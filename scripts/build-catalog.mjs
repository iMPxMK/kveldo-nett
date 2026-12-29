// Kveldo – nattjobb som bygger filmkatalogen for Norge.
// Kjøres av GitHub Actions hver natt. Bruker ikke Claude.
// Kilder: TMDB (titler, handling, lengde, sjanger) og JustWatch via TMDB (hvor den strømmes i Norge),
// OMDb (IMDb-, Rotten Tomatoes- og Metacritic-tall).
// Trenger to hemmeligheter i GitHub: TMDB_TOKEN og OMDB_KEY.

import { readFile, writeFile, mkdir, rm } from "node:fs/promises";

const TMDB = process.env.TMDB_TOKEN;
const OMDB = process.env.OMDB_KEY;
if (!TMDB) { console.error("Mangler TMDB_TOKEN"); process.exit(1); }

const REGION = "NO";
const MAX_PAGES = 500;                         // 20 titler per side; 500 er TMDBs egen grense, så i praksis hele utvalget
const MIN_VOTES = key => (key === "nrk" || key === "tv2" ? 0 : 3);   // norske tjenester: ta med alt
const OMDB_BUDGET = OMDB ? 950 : 0;            // gratisnøkkel: 1 000 per døgn
const RATING_MAX_AGE = y => (y >= new Date().getFullYear() - 1 ? 10 : 45) * 864e5;   // nye filmer oftere, eldre sjeldnere
const NOW = Date.now();
const TODAY = new Date().toISOString().slice(0, 10);

// Tjenestene vi bryr oss om, med nøklene appen bruker
const SERVICES = [
  ["netflix", /^Netflix$/i],
  ["hbo", /^(HBO Max|Max)$/i],
  ["prime", /^Amazon Prime Video$/i],
  ["disney", /^Disney Plus$/i],
  ["sky", /^SkyShowtime$/i],
  ["viaplay", /^Viaplay$/i],
  ["tv2", /^TV ?2 Play$/i],
  ["nrk", /^NRK TV$/i],
  ["apple", /^Apple TV( Plus|\+)?$/i],
];

const GENRE = {
  28: "action", 12: "eventyr", 16: "animasjon", 35: "komedie", 80: "krim", 99: "dokumentar", 18: "drama",
  10751: "familie", 14: "fantasy", 36: "historie", 27: "skrekk", 10402: "musikk", 9648: "mysterium",
  10749: "romantikk", 878: "sci-fi", 10770: "TV-film", 53: "thriller", 10752: "krig", 37: "western",
  10759: "action og eventyr", 10762: "barn", 10763: "nyheter", 10764: "reality", 10765: "sci-fi og fantasy",
  10766: "såpe", 10767: "talkshow", 10768: "krig og politikk",
};
const MOOD = {
  le: [35], spenning: [53, 80, 9648, 27], action: [28, 12, 10759],
  smart: [878, 99, 9648, 36, 10765], koselig: [10751, 10749, 16, 14, 10402],
};

const sleep = ms => new Promise(r => setTimeout(r, ms));
let calls = 0;
async function tmdb(path, params = {}) {
  const u = new URL("https://api.themoviedb.org/3" + path);
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== "") u.searchParams.set(k, v);
  for (let tries = 0; tries < 5; tries++) {
    calls++;
    if (calls % 35 === 0) await sleep(1200); // hold oss godt under grensen
    const r = await fetch(u, { headers: { Authorization: "Bearer " + TMDB, accept: "application/json" } });
    if (r.status === 401) throw new Error("TMDB godtar ikke TMDB_TOKEN. Bruk den lange koden, «API Read Access Token».");
    if (r.status === 429) { await sleep(3000 * (tries + 1)); continue; }
    if (!r.ok) { if (r.status === 404) return null; await sleep(1000); continue; }
    return r.json();
  }
  return null;
}

async function readJSON(p, fallback) { try { return JSON.parse(await readFile(p, "utf8")); } catch { return fallback; } }

async function main() {
  await mkdir("data", { recursive: true });
  const details = await readJSON("data/details.json", {});   // tmdb-id -> grunndata (endres sjelden)
  const ratings = await readJSON("data/ratings.json", {});   // imdb-id -> tall + tidspunkt
  const firstRun = Object.keys(details).length === 0;          // første natt: alt er «gammelt» unntatt helt ferske utgivelser

  // 1) Finn tjeneste-id-ene i Norge
  const prov = {};
  for (const type of ["movie", "tv"]) {
    const res = await tmdb(`/watch/providers/${type}`, { watch_region: REGION });
    for (const p of res?.results || []) for (const [key, re] of SERVICES) if (re.test(p.provider_name)) (prov[key] ||= new Set()).add(p.provider_id);
  }
  console.log("Tjenester funnet:", Object.fromEntries(Object.entries(prov).map(([k, s]) => [k, [...s]])));

  // 2) Hent titler per tjeneste: mest populære + nyeste
  const seen = new Map(); // "movie:123" -> {type,id,services:Set,pop}
  for (const [key, ids] of Object.entries(prov)) {
    const pid = [...ids].join("|");
    for (const type of ["movie", "tv"]) {
      const dateKey = type === "movie" ? "primary_release_date" : "first_air_date";
      const runs = [
        { sort_by: "popularity.desc", pages: MAX_PAGES, [`${dateKey}.lte`]: TODAY },
      ];
      for (const run of runs) {
        for (let page = 1; page <= run.pages; page++) {
          const { pages, ...extra } = run;
          const res = await tmdb(`/discover/${type}`, {
            watch_region: REGION, with_watch_providers: pid, with_watch_monetization_types: "flatrate|free|ads",
            language: "nb-NO", page, "vote_count.gte": MIN_VOTES(key), ...extra,
          });
          const list = res?.results || [];
          for (const x of list) {
            const k = `${type}:${x.id}`;
            const s = seen.get(k) || { type, id: x.id, services: new Set(), pop: 0, tm: 0, vc: 0 };
            s.services.add(key); s.pop = Math.max(s.pop, x.popularity || 0);
            s.vc = x.vote_count || 0;
            if (x.vote_count >= 50) s.tm = x.vote_average || 0;   // TMDB-brukernes snitt, vises til IMDb-tallet er hentet
            seen.set(k, s);
          }
          if (page === 1) console.log(` ${key} ${type} ${run.sort_by}: ${res?.total_results ?? "?"} titler hos tjenesten`);
          if (!res || page >= (res.total_pages || 0)) break;
        }
      }
    }
  }
  console.log("Titler på norske strømmetjenester:", seen.size);

  // 3) Grunndata for titler vi ikke har fra før (handling på norsk, lengde, imdb-id)
  let fresh = 0;
  const kø = [...seen.values()].filter(s => details[`${s.type}:${s.id}`]?.v !== 2); let nr = 0;
  await Promise.all(Array.from({ length: 5 }, async () => { while (nr < kø.length) {
    const s = kø[nr++], k = `${s.type}:${s.id}`;
    const d = await tmdb(`/${s.type}/${s.id}`, { language: "nb-NO", append_to_response: "external_ids,translations" });
    if (!d) continue;
    // norsk tittel og handling hvis de finnes, ellers engelsk
    const tr = lang => (d.translations?.translations || []).filter(x => x.iso_639_1 === lang).map(x => x.data || {});
    const first = (langs, field) => { for (const l of langs) for (const x of tr(l)) { const v = x[field]; if (v && v.trim()) return v.trim(); } return ""; };
    const NO = ["nb", "no", "nn"], tf = s.type === "movie" ? "title" : "name";
    const orig = s.type === "movie" ? d.original_title : d.original_name;
    const latin = t => /[a-zæøå0-9]/i.test(t || "") && !/[^\u0000-\u024F\u1E00-\u1EFF\u2000-\u22FF]/.test(t);
    const own = ["en", "no", "nb", "nn", "sv", "da"].includes(d.original_language) ? orig : "";
    const title = [first(NO, tf), own, first(["en"], tf), orig, d.title || d.name].find(latin);
    if (!title) continue;   // ingen lesbar tittel på norsk eller engelsk
    const hNo = first(NO, "overview"), overview = hNo || first(["en"], "overview") || d.overview || "";
    const date = s.type === "movie" ? d.release_date : d.first_air_date;
    details[k] = {
      v: 2, t: title, ot: orig, hl: hNo ? "" : "en",
      y: date ? +date.slice(0, 4) : 0, date: date || "",
      k: s.type === "movie" ? "film" : "serie",
      g: (d.genres || []).map(g => g.id),
      min: s.type === "movie" ? (d.runtime || 0) : 0,
      imdbId: d.external_ids?.imdb_id || d.imdb_id || "",
      h: overview.slice(0, 600),
      lang: d.original_language || "",
      // når Kveldo så tittelen første gang (brukes på «Nytt»-siden)
      fs: details[k] ? details[k].fs || 0 : firstRun ? (date && Date.parse(date) > NOW - 42 * 864e5 ? Date.parse(date) : 0) : NOW,
    };
    fresh++;
  } }));
  console.log("Nye titler hentet:", fresh);
  // kommer veldig mange på én gang, er det utvalget som er utvidet, ikke nyheter: da teller bare ferske utgivelser som nye
  const perTid = {}; for (const k in details) if (details[k].fs) perTid[details[k].fs] = (perTid[details[k].fs] || 0) + 1;
  for (const k in details) { const d = details[k]; if (perTid[d.fs] > 600) { const t = Date.parse(d.date || "") || 0; d.fs = t > d.fs - 42 * 864e5 && t <= NOW ? t : 0; } }

  // 4) Tall fra OMDb: først titler uten tall, så de mest populære med gamle tall
  if (OMDB_BUDGET) {
    const byPop = [...seen.values()].sort((a, b) => b.pop - a.pop).map(s => details[`${s.type}:${s.id}`]).filter(d => d && d.imdbId);
    const missing = byPop.filter(d => !ratings[d.imdbId]).sort((a, b) => (a.k === "film" ? 0 : 1) - (b.k === "film" ? 0 : 1)); // film først, mest populære øverst
    const stale = byPop.filter(d => ratings[d.imdbId] && NOW - ratings[d.imdbId].ts > RATING_MAX_AGE(d.y));
    let used = 0;
    for (const d of [...missing, ...stale]) {
      if (used >= OMDB_BUDGET) break;
      used++;
      try {
        const r = await fetch(`https://www.omdbapi.com/?apikey=${OMDB}&i=${d.imdbId}`);
        const j = await r.json();
        if (j.Response === "False") {
          if (/limit|api key/i.test(j.Error || "")) { console.log("::warning::OMDb stoppet:", String(j.Error).replaceAll(OMDB, "***")); break; }
          ratings[d.imdbId] = { ts: NOW }; continue; }
        const rt = (j.Ratings || []).find(x => /Rotten/.test(x.Source))?.Value || "";
        ratings[d.imdbId] = {
          imdb: j.imdbRating && j.imdbRating !== "N/A" ? j.imdbRating.replace(".", ",") : "",
          rt: rt ? rt.replace("%", " %") : "",
          mc: j.Metascore && j.Metascore !== "N/A" ? j.Metascore : "",
          ts: NOW,
        };
      } catch { /* prøv igjen i morgen */ }
    }
    console.log("OMDb-oppslag i natt:", used, "– titler med IMDb-tall totalt:", Object.values(ratings).filter(r => r.imdb).length);
  }

  // 5) Lag katalogen appen leser
  const sixWeeks = NOW - 42 * 864e5;
  const out = [], handling = {};   // handlingen ligger i egen fil, så katalogen åpner raskt på mobil
  for (const s of seen.values()) {
    const d = details[`${s.type}:${s.id}`];
    if (!d || !d.t || d.v !== 2) continue;
    if (d.k === "film" && d.min > 0 && d.min < 40) continue;   // kortfilmer
    const r = (d.imdbId && ratings[d.imdbId]) || {};
    const svc = SERVICES.map(([k]) => k).filter(k => s.services.has(k));
    const moods = Object.entries(MOOD).filter(([, ids]) => d.g.some(g => ids.includes(g))).map(([m]) => m);
    const first = (d.h.match(/^.{20,180}?[.!?](\s|$)/) || [d.h.length > 160 ? d.h.slice(0, 158).replace(/\s+\S*$/, "") + " …" : d.h])[0].trim();
    const all = d.g.map(g => GENRE[g]).filter(Boolean), dec = n => n ? n.toFixed(1).replace(".", ",") : "";
    const x = {
      t: d.t.replace(/\u00AD/g, ""), ot: d.ot && d.ot !== d.t && /[a-z]/i.test(d.ot) ? d.ot : "", y: d.y, k: d.k, g: all.slice(0, 3).join(", "), gs: all.length > 3 ? all.join(", ") : "",
      min: d.min, imdb: r.imdb, rt: r.rt, mc: r.mc, rd: r.imdb || r.rt || r.mc ? Math.floor(r.ts / 864e5) : 0, tm: dec(s.tm),
      p: svc[0], ps: svc, nye: !!d.date && Date.parse(d.date) > sixWeeks,
      d: first, hl: d.h ? d.hl : "", la: d.lang, fs: d.fs, mood: moods, pop: Math.round(s.pop), vc: Math.round(Math.log10(s.vc + 1) * 10), id: `${s.type}:${s.id}`, ii: d.imdbId,
    };
    for (const k in x) if (x[k] === "" || x[k] === 0 || x[k] === undefined || x[k] === false) delete x[k];   // mindre fil
    if (d.h && d.h !== first) handling[x.id] = d.h;
    out.push(x);
  }
  out.sort((a, b) => b.pop - a.pop);

  // skriv aldri over en god katalog med en nesten tom en
  const old = await readJSON("data/catalog.json", null);
  if (out.length < Math.max(200, (old?.count || 0) * 0.5)) throw new Error(`Bare ${out.length} titler funnet, så katalogen beholdes som den var.`);

  await writeFile("data/details.json", JSON.stringify(details));
  await writeFile("data/ratings.json", JSON.stringify(ratings));
  const DELER = 256, hd = Array.from({ length: DELER }, () => ({}));
  for (const id in handling) hd[+id.split(":")[1] % DELER][id] = handling[id];
  await rm("data/handling", { recursive: true, force: true }); await mkdir("data/handling", { recursive: true });
  for (let i = 0; i < DELER; i++) await writeFile(`data/handling/${i}.json`, JSON.stringify(hd[i]));
  await rm("data/handling.json", { force: true });
  // kjernen åpner først på mobil; de smaleste titlene lastes rett etterpå
  const kjent = x => (x.vc || 0) >= 17 || x.nye || x.imdb || ["no", "nb", "nn"].includes(x.la);
  const kjerne = out.filter(kjent), hale = out.filter(x => !kjent(x));
  const newTonight = out.filter(x => x.fs && x.fs >= NOW - 864e5).length;
  await writeFile("data/catalog.json", JSON.stringify({ newTonight,
    updated: new Date().toISOString(), region: REGION, count: out.length,
    source: "TMDB og JustWatch (strømmedata), OMDb (ratinger)", titles: kjerne,
  }));
  await writeFile("data/hale.json", JSON.stringify({ updated: new Date().toISOString(), titles: hale }));
  console.log("Kjerne:", kjerne.length, "hale:", hale.length);
  const per = Object.fromEntries(SERVICES.map(([k]) => [k, out.filter(x => x.ps.includes(k)).length]));
  console.log("Katalog skrevet:", out.length, "titler", per, "TMDB-kall:", calls);
}

main().catch(e => { console.error(e); process.exit(1); });
