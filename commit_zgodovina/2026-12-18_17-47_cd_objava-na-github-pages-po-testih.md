---
category: ci
title: "Objavi dnevnik po uspešnih testih"
summary: "GitHub Pages prejme samo javne datoteke iz main."
planning_artifact: docs/plans/done/2026-12-18_pages.md
---

# CD – Objava na GitHub Pages po uspešnih testih

[Commit](https://github.com/0zB0/dnevnik-dogodkov/commit/87d8533)

## Sprememba

[Načrt](../docs/plans/done/2026-12-18_pages.md) dopolnjuje CI z objavo. V ci.yml je posel deploy odvisen od uspeha test. Samo deploy ima pravici pages in id-token za pisanje. README vsebuje naslov in pogoje objave.

## Preverjanje

| Primer | Pričakovano | Opaženo | Stanje |
|---|---|---|---|
| Lokalna priprava imenika | Le javne datoteke | index.html, style.css, script.js, LICENSE | Uspešno |
| Nastavitev Pages prek API | Vir GitHub Actions | build_type je workflow | Uspešno |

Rezultat objave po potisku je v [Actions](https://github.com/0zB0/dnevnik-dogodkov/actions/workflows/ci.yml).
