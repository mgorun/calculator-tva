# Calculator TVA

[![CI/CD](https://github.com/mgorun/calculator-tva/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/mgorun/calculator-tva/actions/workflows/ci-cd.yml)

Un exemplu simplu de CI/CD cu GitHub Actions: un calculator de TVA în JavaScript, testat și publicat automat.

**Site:** https://mgorun.github.io/calculator-tva/

## Ce face calculatorul

- adaugă TVA la un preț sau extrage TVA dintr-un preț final
- folosește cotele de 21% și 11%
- rotunjește sumele la bani

## Cum funcționează CI/CD

1. O modificare ajunge pe `main`.
2. **CI (integrare continuă):** GitHub rulează testele din `tva.test.js`.
3. **CD (livrare continuă):** dacă testele trec, site-ul se publică automat. Dacă pică, rămâne online versiunea anterioară.

La un pull request rulează doar testele, fără publicare.

## Încearcă și tu

1. Apasă **Fork**, ca să ai propria copie a proiectului.
2. În **Settings > Pages**, la **Source**, alege **GitHub Actions**.
3. În fila **Actions**, activează rulările automate.
4. În `tva.js`, schimbă `COTA_STANDARD` din `21` în `19` și salvează pe `main`. Testele pică, iar publicarea este oprită.
5. Repară valoarea și salvează din nou. Testele trec, iar site-ul se publică.

## Fișiere

| Fișier | Rol |
| --- | --- |
| `index.html` | pagina |
| `tva.js` | calculele |
| `tva.test.js` | testele |
| `.github/workflows/ci-cd.yml` | pașii automați |

## Rulare locală

Testele au nevoie de Node.js 22 sau mai nou:

```bash
npm test
```

Pentru a deschide pagina, pornește un server local și intră pe http://localhost:8080:

```bash
python3 -m http.server 8080
```
