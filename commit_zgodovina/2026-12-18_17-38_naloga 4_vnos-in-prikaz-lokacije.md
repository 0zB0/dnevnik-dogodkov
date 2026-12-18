---
category: feat
title: "Dodaj lokacijo v obrazec, shranjevanje in prikaz dogodkov"
summary: "Dodaj polje Lokacija in njegovo vrednost shrani ter prikaži ob dogodku."
planning_artifact: docs/plans/done/2026-12-18_vaja-a.md
---

# Naloga 4 – Vnos, shranjevanje in prikaz lokacije

[Commit](https://github.com/0zB0/dnevnik-dogodkov/commit/ab09e8b)

## Vzrok in spremembe

[Korak 4](../docs/plans/done/2026-12-18_vaja-a.md) · index.html in script.js

Prvotni obrazec in objekt dogodka sta vsebovala le naziv in datum poleg samodejnega ID-ja dogodka. Dodaj polje Lokacija in njegovo vrednost shrani ter prikaži ob dogodku.

## Preverjanje

Lokalni Chromium 145 prek Playwrighta, ločen profil. Lokacija je neobvezna, ker navodila ne zahtevajo obveznega vnosa.

| Primer in koraki | Pričakovano | Opaženo in dokaz | Stanje |
|---|---|---|---|
| Vnesi Maribor, osveži in preveri še starejši zapis | Lokacija ostane vidna, stari zapis nima odvečnega ločila. | V JSON in na zaslonu ostane Maribor. Stari zapis se izpiše kot `31. 12. 2025 – Stari`. | Uspešno |

Pri širini 375 px ni vodoravnega drsenja. Ponovljeni preizkusi prikaza, brisanja, shranjevanja in vrstnega reda so uspeli. GitHub Pages ni bil preizkušen.
