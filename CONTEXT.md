# Dnevnik dogodkov

[Navodila in oddaja](README.md) · [Načrt vaje](docs/plans/done/2026-12-18_vaja-a.md) · [Zgodovina sprememb](commit_zgodovina/)

Aplikacija teče v brskalniku. [index.html](index.html) določa obrazec in seznam, [style.css](style.css) videz, [script.js](script.js) pa dogodke in prikaz. Podatki ostanejo v brskalniku pri istem izvoru strani. Lokalna stran in GitHub Pages imata ločena zapisa.

## Predvideni potek

```text
zagon → nalozi() → dogodki → prikazi() → seznam in števec
vnos ali izbris → sprememba seznama dogodki → shrani() → prikazi()
```

## Kaj pokaže pregled izvorne različice 7347e7b

- HTML ima `id="seznam"`. Selektor `.seznam` išče razred, zato je rezultat `null` in prvi klic `replaceChildren()` odpove.
- `shrani()` preda tabelo objektov neposredno v `setItem()`. Pri enem dogodku nastane besedilo `[object Object]`, ki ga `JSON.parse()` ne more prebrati.
- `prikazi()` primerja naziva. Datuma v obliki `YYYY-MM-DD` lahko primerjamo kot niza pred pretvorbo v slovenski zapis.

Prva napaka ovira opazovanje drugih dveh. Rezultate dejanskih preizkusov beležimo pri posameznem popravku.

## Trenutna različica

Obrazec bere tudi neobvezno lokacijo. Po odstranitvi presledkov na robovih se vrednost shrani v JSON skupaj z nazivom, datumom in ID-jem. Pri starejših zapisih brez lokacije se izpišeta samo datum in naziv.
