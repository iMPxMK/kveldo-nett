// Kveldo – «Ligner på …». Kjøres etter build-catalog.mjs og bruker ikke AI.
// Henter TMDB-anbefalinger, temaer, regissør og skuespillere, og regner ut hvilke titler i katalogen
// som ligner mest på hver film eller serie. Dekker også kjente titler som ikke strømmes i Norge.
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";

const TMDB = process.env.TMDB_TOKEN, LOCAL = process.argv.includes("--lokalt");   // --lokalt: bare regn, ikke hent
if (!TMDB && !LOCAL) { console.error("Mangler TMDB_TOKEN"); process.exit(1); }
const NOW = Date.now(), DAY = 864e5;
const KNOWN_PAGES = { movie: 170, tv: 60 };     // 20 per side, de mest stemte titlene i verden
const REFRESH = 350, MAX_AGE = 45 * DAY;        // litt av gangen, så anbefalingene holder seg ferske

const sleep = ms => new Promise(r => setTimeout(r, ms));
let calls = 0;
async function tmdb(path, params = {}) {
  const u = new URL("https://api.themoviedb.org/3" + path);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v);
  for (let i = 0; i < 5; i++) {
    calls++;
    try {
      const r = await fetch(u, { headers: { Authorization: "Bearer " + TMDB, accept: "application/json" } });
      if (r.status === 401) throw new Error("401");
      if (r.status === 429) { await sleep(3000 * (i + 1)); continue; }
      if (r.status === 404) return null;
      if (r.ok) return await r.json();
    } catch (e) { if (e.message === "401") throw new Error("TMDB godtar ikke TMDB_TOKEN."); }
    await sleep(800 * (i + 1));
  }
  return null;
}
const readJSON = async (p, f) => { try { return JSON.parse(await readFile(p, "utf8")); } catch { return f; } };
async function pool(list, n, fn) { let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < list.length) await fn(list[i++]); })); }
const latin = t => /[a-zæøå0-9]/i.test(t || "") && !/[^\u0000-\u024F\u1E00-\u1EFF\u2000-\u22FF]/.test(t);

const TEMA = JSON.parse(await readFile(new URL("./temaer.json", import.meta.url), "utf8"));   // engelsk TMDB-tema -> norsk

async function main() {
  const cat = await readJSON("data/catalog.json", null), details = await readJSON("data/details.json", {});
  if (!cat?.titles?.length) throw new Error("Mangler katalogen");
  cat.titles.push(...((await readJSON("data/hale.json", null))?.titles || []));
  const T = await readJSON("data/traits.json", { kw: {}, folk: {}, t: {} });

  if (!LOCAL) {
    // 1) hvilke titler skal kunne søkes på
    const want = new Map(cat.titles.map(x => [x.id, null]));
    for (const type of ["movie", "tv"]) {
      const pages = Array.from({ length: KNOWN_PAGES[type] }, (_, i) => i + 1);
      await pool(pages, 5, async page => {
        const r = await tmdb(`/discover/${type}`, { sort_by: "vote_count.desc", page, language: "en-US" });
        for (const x of r?.results || []) { const k = `${type}:${x.id}`; want.set(k, { en: x.title || x.name, v: x.vote_count }); }
      });
    }
    // 2) hent trekk for det vi mangler, og frisk opp litt av det eldste
    const miss = [...want.keys()].filter(k => !T.t[k]);
    const old = [...want.keys()].filter(k => T.t[k] && NOW - T.t[k].ts > MAX_AGE).sort((a, b) => T.t[a].ts - T.t[b].ts).slice(0, REFRESH);
    console.log("Søkbare titler:", want.size, "– nye:", miss.length, "– friskes opp:", old.length);
    let done = 0;
    await pool([...miss, ...old], 6, async k => {
      const [type, id] = k.split(":"), mv = type === "movie";
      const d = await tmdb(`/${type}/${id}`, { language: "nb-NO", append_to_response: "recommendations,keywords,credits" });
      if (++done % 1000 === 0) console.log("…", done);
      if (!d) return;
      const kw = (d.keywords?.keywords || d.keywords?.results || []), crew = d.credits?.crew || [];
      const dir = mv ? crew.filter(c => c.job === "Director") : (d.created_by || []), cast = (d.credits?.cast || []).slice(0, 5);
      for (const x of kw) T.kw[x.id] = x.name;
      for (const p of [...dir.slice(0, 2), ...cast]) T.folk[p.id] = p.name;
      const w = want.get(k), nb = mv ? d.title : d.name, orig = mv ? d.original_title : d.original_name;
      T.t[k] = {
        n: [nb, w?.en, orig].find(latin) || "", o: [w?.en, orig].find(x => latin(x) && x !== nb) || "", v: d.vote_count || w?.v || 0,
        y: +((mv ? d.release_date : d.first_air_date) || "").slice(0, 4) || 0, g: (d.genres || []).map(g => g.id), l: d.original_language || "",
        r: (d.recommendations?.results || []).map(x => x.id), w: kw.map(x => x.id), d: dir.slice(0, 2).map(x => x.id), c: cast.map(x => x.id), ts: NOW,
      };
    });
    await writeFile("data/traits.json", JSON.stringify(T));
    console.log("TMDB-kall:", calls);
  }

  // 3) regn ut likhet
  const ids = cat.titles.map(x => x.id), info = cat.titles.map(x => ({ x, k: x.id, t: T.t[x.id] })), pos = new Map(ids.map((k, i) => [k, i]));
  const all = Object.keys(T.t).filter(k => T.t[k].n || pos.has(k)), N = all.length;
  const df = {}; for (const k of all) for (const w of T.t[k].w) df[w] = (df[w] || 0) + 1;
  const idf = w => Math.log(N / (df[w] || 1)), len = t => t._l ??= Math.sqrt(t.w.reduce((a, w) => a + idf(w) ** 2, 0)) || 1;
  const inv = { w: new Map(), d: new Map(), c: new Map(), r: new Map() };
  const put = (m, k, i) => { const a = m.get(k); a ? a.push(i) : m.set(k, [i]); };
  info.forEach((e, i) => {
    if (!e.t) return; const ty = e.k.split(":")[0];
    for (const w of e.t.w) if (df[w] < N * 0.12) put(inv.w, w, i);
    for (const p of e.t.d) put(inv.d, p, i); for (const p of e.t.c) put(inv.c, p, i);
    e.t.r.forEach((r, p) => put(inv.r, `${ty}:${r}`, [i, p]));       // hvem anbefaler r
  });
  const NEAR = new Set(["en", "no", "nb", "nn", "sv", "da"]);
  const fam = g => new Set(g.flatMap(x => x === 10759 ? [28, 12] : x === 10765 ? [878, 14] : x === 10768 ? [10752] : [x]));
  const DELER = 256, del = Array.from({ length: DELER }, () => ({})), sok = []; let antall = 0;
  for (const k of all) {
    const a = T.t[k], [ty] = k.split(":"), S = new Map(), add = (i, v) => S.set(i, (S.get(i) || 0) + v);
    a.r.forEach((r, p) => { const i = pos.get(`${ty}:${r}`); if (i != null) add(i, 2.6 * (1 - p / 30)); });
    for (const [i, p] of inv.r.get(k) || []) add(i, 1.5 * (1 - p / 30));
    const co = new Map(); a.r.forEach(r => { for (const [i] of inv.r.get(`${ty}:${r}`) || []) co.set(i, (co.get(i) || 0) + 1); });
    for (const [i, n] of co) add(i, 2.4 * n / Math.sqrt(a.r.length * info[i].t.r.length));
    const kws = new Map(); for (const w of a.w) for (const i of inv.w.get(w) || []) kws.set(i, (kws.get(i) || 0) + idf(w) ** 2);
    for (const [i, n] of kws) add(i, 5 * n / (Math.max(len(a), 9) * Math.max(len(info[i].t), 9)));
    for (const p of a.d) for (const i of inv.d.get(p) || []) add(i, ty === "movie" ? 1.45 : 1.1);
    const cs = new Map(); for (const p of a.c) for (const i of inv.c.get(p) || []) cs.set(i, (cs.get(i) || 0) + 1);
    for (const [i, n] of cs) add(i, Math.min(.8, n * .35));
    const ga = fam(a.g), rows = [];
    for (const [i, s0] of S) {
      const e = info[i], b = e.t; if (!b || e.k === k) continue;
      const gb = fam(b.g), sh = [...ga].filter(g => gb.has(g)).length, un = new Set([...ga, ...gb]).size || 1; let s = s0 + 1.5 * sh / un;
      if (ga.size && !sh) s -= 1; if (ga.has(35) !== gb.has(35)) s -= .35; if (ga.has(16) !== gb.has(16)) s -= .9; if (ga.has(99) !== gb.has(99)) s -= 1.2; if (ga.has(27) !== gb.has(27)) s -= .4;
      if (!NEAR.has(b.l) && b.l !== a.l) s -= .7;
      const v = parseFloat(String(e.x.imdb || e.x.tm || "").replace(",", ".")); s += v ? Math.max(-.6, Math.min(.35, (v - 6.4) * .2)) : -.2;
      if (b.v < 30) s -= .5;            // lite kjent: må ligne mer for å komme med
      if (s >= 1.25) rows.push([i, s]);
    }
    rows.sort((x, y) => y[1] - x[1]);
    const same = rows.filter(r => ids[r[0]].startsWith(ty)).slice(0, 26), other = rows.filter(r => !ids[r[0]].startsWith(ty)).slice(0, 10), flat = [];
    for (const [i, s] of [...same, ...other]) {
      const b = info[i].t, why = [], d = a.d.find(p => b.d.includes(p)), c = a.c.filter(p => b.c.includes(p));
      if (d) why.push((ty === "movie" ? "samme regissør: " : "samme skaper: ") + T.folk[d]);
      const te = [...new Set(a.w.filter(w => b.w.includes(w) && TEMA[T.kw[w]]).sort((x, y) => idf(y) - idf(x)).map(w => TEMA[T.kw[w]]))].slice(0, 3);
      if (te.length) why.push(te.join(", ")); if (c.length && why.length < 2) why.push("med " + T.folk[c[0]]);
      flat.push(ids[i], why.join(" · "));
    }
    if (!flat.length) continue;
    del[+k.split(":")[1] % DELER][k] = flat; antall++;
    if (!pos.has(k)) sok.push([k, a.n, a.o, a.y, Math.round(Math.log10(a.v + 1) * 10)]);   // titler i katalogen kan søkes på derfra
  }
  sok.sort((x, y) => y[4] - x[4]);
  if (antall < 1000) throw new Error(`Bare ${antall} titler med likhet, beholder de gamle filene.`);
  await rm("data/like", { recursive: true, force: true }); await mkdir("data/like", { recursive: true });
  await writeFile("data/like/sok.json", JSON.stringify(sok));
  for (let i = 0; i < DELER; i++) await writeFile(`data/like/${i}.json`, JSON.stringify(del[i]));
  console.log("Ligner på:", antall, "søkbare titler, hvorav", sok.length, "ikke strømmes i Norge nå");
}
main().catch(e => { console.error(e); process.exit(1); });
