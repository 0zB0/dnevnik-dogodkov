---
category: fix
title: "Popravi selektor seznama"
summary: "Uporabi `#seznam` v `querySelector()`."
planning_artifact: docs/plans/done/2026-12-18_vaja-a.md
---

# Težava 1 – Seznam se ne prikaže

[Commit popravka](https://github.com/0zB0/dnevnik-dogodkov/commit/a4b2dea)

## Vzrok in spremembe

[Korak 1](../docs/plans/done/2026-12-18_vaja-a.md) · script.js

`.seznam` išče razred, seznam pa ima ID. Uporabi `#seznam` v `querySelector()`.

## Preverjanje

Lokalni Chromium 145 prek Playwrighta, ločen profil. Pred popravkom je `replaceChildren()` odpovedal na vrednosti `null`.

| Primer in koraki | Pričakovano | Opaženo in dokaz | Stanje |
|---|---|---|---|
| Odpri prazno stran in dodaj A | Prvi vnos je viden. | Števec 0 → 1, prikazan je `20. 12. 2026 – A` brez napake pri izrisu. | Uspešno |

Osvežitev še sproži napako pri branju JSON (korak 2).
