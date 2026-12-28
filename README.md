# Kveldo

Filmvelgeren for filmkvelden. Trykk «Trekk», så finner automaten kveldens film eller serie blant alt som strømmes i Norge.

- **Nettside:** `index.html` (GitHub Pages)
- **Katalog:** `data/catalog.json`, bygget hver natt av `.github/workflows/katalog.yml`
- **Kilder:** TMDB (filmdata), JustWatch via TMDB (hvor den strømmes i Norge), OMDb (IMDb, Rotten Tomatoes, Metacritic)

Kveldo bruker TMDB-API-et, men er ikke godkjent eller sertifisert av TMDB. Strømmedata fra JustWatch.

Nattjobben trenger to hemmeligheter under Settings → Secrets and variables → Actions: `TMDB_TOKEN` og `OMDB_KEY`.
