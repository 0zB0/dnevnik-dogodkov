# Dnevnik dogodkov – vaja A: Beri, zaženi, spremeni

**Izvirni repozitorij** · [cinzat/dnevnik-dogodkov](https://github.com/cinzat/dnevnik-dogodkov)

> **Rešitev** · Vse tri napake so odpravljene. Neobvezna lokacija se shrani skupaj z dogodkom. [Rezultati preverjanj](#4-zapišite-kaj-ste-naredili) so v tabeli spodaj.

## Izvirna navodila za vajo

Repozitorij za vajo A pri predmetu **Spletno programiranje (SP)**, Alma Mater Europaea, 2026/27. Aplikacija je ista kot v predavanjih, le da so v `script.js` **tri napake**.

Vse delate v brskalniku: na GitHubu (spletni vmesnik) in v DevTools (F12). Ničesar ni treba nameščati.

## 1. Pripravite svojo kopijo

1. Prijavite se v GitHub in zgoraj desno kliknite **Fork** > **Create fork**. Repozitorij je zdaj na vašem računu.
2. V svojem repozitoriju: **Settings > Pages**, Source: *Deploy from a branch*, Branch: `main`, mapa `/ (root)`, **Save**.
3. Po minuti ali dveh je aplikacija na naslovu `https://<vaše-uporabniško-ime>.github.io/dnevnik-dogodkov/`. Odprite jo v Chromu in pritisnite F12.

Datoteko urejate tako, da jo na GitHubu odprete in kliknete ikono svinčnika. Ko končate, spodaj napišete sporočilo in kliknete **Commit changes**. Vsak commit je ena shranjena sprememba. Objavljena stran se posodobi v minuti ali dveh.

## 2. Najdite in popravite tri napake

| Napaka | Kaj opazite |
| --- | --- |
| 1 | Seznam se ne prikaže, v Console je rdeče sporočilo. |
| 2 | Dodate dogodek in osvežite stran (F5): dogodka ni več, v Console je napaka. Poglejte tudi Application > Local storage. |
| 3 | Dogodki niso urejeni po datumu, čeprav bi morali biti. |

Vsako napako popravite v **svojem commitu**. Sporočilo pove, kaj ste popravili, na primer »Popravi selektor seznama«.

Pomagajo vam: sporočilo v Console (klik na ime datoteke in vrstico), prelomna točka v Sources, Application > Local storage in komentarji v kodi. AI smete uporabiti, vendar morate vsak popravek razumeti in razložiti.

## 3. Dodajte polje »lokacija«

Dogodek naj ima poleg naziva in datuma tudi lokacijo (na primer »Maribor« ali »spletno«):

- polje z oznako `label` v obrazcu (`index.html`),
- lokacija se shrani skupaj z dogodkom (`script.js`),
- lokacija se izpiše v seznamu.

Preverite: dodate dogodek z lokacijo, osvežite stran, lokacija ostane.

## 4. Zapišite, kaj ste naredili

Tukaj v README (ikona svinčnika) izpolnite tabelo:

| Napaka | Vzrok | Popravek | Kako sem preveril |
| --- | --- | --- | --- |
| 1 | `.seznam` išče razred, seznam pa ima ID. | Uporabi `#seznam` v `querySelector()`. | Odpri prazno stran in dodaj A → Števec 0 → 1, prikazan je `20. 12. 2026 – A` brez napake pri izrisu. |
| 2 | Neposreden zapis objekta ustvari `[object Object]`. | Pred zapisom uporabi `JSON.stringify(dogodki)`. | Dodaj A, osveži, izbriši in znova osveži → Po osvežitvi je A v seznamu in v prebranem JSON, po izbrisu je v shrambi `[]` in števec kaže 0. |
| 3 | Primerjava nazivov uredi seznam po abecedi. | Primerjaj `a.datum` in `b.datum` v obliki `YYYY-MM-DD`. | Dodaj A za 20. 12. 2026 in Z za 19. 12. 2026 → Po osvežitvi je prvi Z (19. 12.), drugi A (20. 12.). |

Če ste uporabljali AI, dodajte kratek **dnevnik rabe AI**: datum, orodje, povzetek poziva, kaj ste prevzeli in kako ste preverili.

## 5. Oddaja

V Moodle (naloga »Vaja A«) do **23:59 na dan vaje** oddate povezavo do svojega repozitorija (`https://github.com/<vaše-uporabniško-ime>/dnevnik-dogodkov`). Upošteva se tudi prepozna oddaja. Oddana vaja prinese +0,25 k končni oceni.

Kdor GitHuba res ne more uporabljati, odda ZIP s popravljenimi datotekami in izpolnjeno tabelo.

## Licenca

MIT – glejte `LICENSE`.

## Delovni zapisi za Vajo A

[Opis aplikacije](CONTEXT.md) · [Načrt in preizkusi](docs/plans/done/2026-12-18_vaja-a.md) · [Zgodovina sprememb](commit_zgodovina/)

### Dnevnik rabe AI

| Datum | Orodje | Povzetek poziva | Prevzeto | Preverjanje |
|---|---|---|---|---|
| 18. 12. 2026 | Codex | Ustvari zasebno kopijo, razloži aplikacijo in uredi dokumentacijo. | Kopija, opis vzrokov napak in načrt preizkusov. | Codex je primerjal veji na GitHubu, pregledal HTML in JS ter preveril povezave. Takrat aplikacija še ni bila preizkušena. |
| 18. 12. 2026 | Codex | Izvedi in dokumentiraj korak 1 po načrtu. | Uporabi `#seznam` v `querySelector()`. | Chromium prek Playwright. [Odpri prazno stran in dodaj A](commit_zgodovina/2026-12-18_17-38_tezava%201_seznam-se-ne-prikaze.md) |
| 18. 12. 2026 | Codex | Izvedi in dokumentiraj korak 2 po načrtu. | Pred zapisom uporabi `JSON.stringify(dogodki)`. | Chromium prek Playwright. [Dodaj A, osveži, izbriši in znova osveži](commit_zgodovina/2026-12-18_17-38_tezava%202_dogodki-po-osvezitvi-izginejo.md) |
| 18. 12. 2026 | Codex | Izvedi in dokumentiraj korak 3 po načrtu. | Primerjaj `a.datum` in `b.datum` v obliki `YYYY-MM-DD`. | Chromium prek Playwright. [Dodaj A za 20. 12. 2026 in Z za 19. 12. 2026](commit_zgodovina/2026-12-18_17-38_tezava%203_dogodki-niso-urejeni-po-datumu.md) |
| 18. 12. 2026 | Codex | Izvedi in dokumentiraj korak 4 po načrtu. | Dodaj polje Lokacija in njegovo vrednost shrani ter prikaži ob dogodku. | Chromium prek Playwright. [Vnesi Maribor, osveži in preveri še starejši zapis](commit_zgodovina/2026-12-18_17-38_naloga%204_vnos-in-prikaz-lokacije.md) |
| 18. 12. 2026 | Codex | Dodaj preprost CI. | GitHub Actions in trije testi Playwright. | Lokalno so uspeli vsi trije. Namerno napačna primerjava nazivov je sprožila napako testa vrstnega reda. |
| 18. 12. 2026 | Codex | Objavi stran po uspešnih testih. | Ločen korak za GitHub Pages. | [Zagoni CI/CD](https://github.com/0zB0/dnevnik-dogodkov/actions/workflows/ci.yml) |

## Samodejno preverjanje

[GitHub Actions](https://github.com/0zB0/dnevnik-dogodkov/actions/workflows/ci.yml) ob potisku na `main` ali pull requestu za `main` preveri sintakso JavaScripta in zažene tri teste v Chromiumu. Zagon je mogoč tudi ročno. Po uspešnih testih na `main` se ob potisku ali ročnem zagonu objavi [Dnevnik dogodkov](https://0zb0.github.io/dnevnik-dogodkov/). Pull requesti zaženejo samo teste.

Za lokalne teste potrebuješ Node.js 24 in Python 3. Playwright sam zažene lokalni strežnik na vratih 4173.

```sh
npm ci
npx playwright install --only-shell chromium
npm test
```
