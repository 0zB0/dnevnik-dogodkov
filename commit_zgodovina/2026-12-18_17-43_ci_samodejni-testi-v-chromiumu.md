---
category: ci
title: "ci: Preveri dnevnik v Chromiumu"
summary: "GitHub Actions ponovi preizkuse ključnih funkcij."
planning_artifact: docs/plans/done/2026-12-18_ci.md
---

# CI – Samodejni testi v Chromiumu

[Commit](https://github.com/0zB0/dnevnik-dogodkov/commit/684b57d)

## Vzrok in spremembe

[Načrt](../docs/plans/done/2026-12-18_ci.md) prenaša lokalne preizkuse v CI. Workflow ima en posel z dovoljenjem za branje. Paket Playwright in njegove različice določa package-lock.json. Testi uporabljajo začasni lokalni strežnik. .gitignore izključuje odvisnosti in rezultate.

## Preverjanje

| Primer in koraki | Pričakovano | Opaženo | Stanje |
|---|---|---|---|
| npm ci in npm test | Veljaven JS in trije uspešni testi | 3 passed | Uspešno |
| V kopiji razvrsti po nazivu | Test za vrstni red zazna napako | 1 failed, 2 passed | Uspešno |
| V kopiji uporabi script.js iz 5e48ec8 | Manjkata lokacija in pravo razvrščanje | 2 failed, 1 passed | Uspešno |

Rezultati veljajo za lokalni Chromium. HTML in CSS sta preverjena prek obrazca in izračunanega sloga. Rezultati CI so v Actions.
