---
category: fix
title: "Razvrsti dogodke po datumu od najzgodnejšega"
summary: "Primerjaj `a.datum` in `b.datum` v obliki `YYYY-MM-DD`."
planning_artifact: docs/plans/done/2026-12-18_vaja-a.md
---

# Težava 3 – Dogodki niso urejeni po datumu

[Commit](https://github.com/0zB0/dnevnik-dogodkov/commit/8247ce8)

## Vzrok in spremembe

[Korak 3](../docs/plans/done/2026-12-18_vaja-a.md) · script.js

Primerjava nazivov uredi seznam po abecedi. Primerjaj `a.datum` in `b.datum` v obliki `YYYY-MM-DD`.

## Preverjanje

Lokalni Chromium 145 prek Playwrighta, ločen profil. Pred spremembo se je najprej prikazal A.

| Primer in koraki | Pričakovano | Opaženo in dokaz | Stanje |
|---|---|---|---|
| Dodaj A za 20. 12. 2026 in Z za 19. 12. 2026 | Z je prvi kljub obratnemu vrstnemu redu vnosa. | Po osvežitvi je prvi Z (19. 12.), drugi A (20. 12.). | Uspešno |

Ponovljena preizkusa prikaza in shranjevanja sta uspela. Sledi lokacija.
