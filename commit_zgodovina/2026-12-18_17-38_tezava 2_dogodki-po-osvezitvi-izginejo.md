---
category: fix
title: "Shrani dogodke v localStorage kot JSON"
summary: "Pred zapisom uporabi `JSON.stringify(dogodki)`."
planning_artifact: docs/plans/done/2026-12-18_vaja-a.md
---

# Težava 2 – Dogodki po osvežitvi izginejo

[Commit](https://github.com/0zB0/dnevnik-dogodkov/commit/5e48ec8)

## Vzrok in spremembe

[Korak 2](../docs/plans/done/2026-12-18_vaja-a.md) · script.js

Neposreden zapis objekta ustvari `[object Object]`. Pred zapisom uporabi `JSON.stringify(dogodki)`.

## Preverjanje

Lokalni Chromium 145 prek Playwrighta, ločen profil. Pred spremembo je branje po osvežitvi sprožilo napako `is not valid JSON`.

| Primer in koraki | Pričakovano | Opaženo in dokaz | Stanje |
|---|---|---|---|
| Dodaj A, osveži, izbriši in znova osveži | Podatek preživi osvežitev in se po izbrisu ne vrne. | Po osvežitvi je A v seznamu in v prebranem JSON, po izbrisu je v shrambi `[]` in števec kaže 0. | Uspešno |

Prejšnjega zapisa `[object Object]` ni mogoče pretvoriti nazaj v dogodke. Preizkus je potekal v svežem profilu. Vrstni red je še napačen (korak 3).
