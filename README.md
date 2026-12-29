# Calculator TVA

[![CI/CD](https://github.com/mgorun/calculator-tva/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/mgorun/calculator-tva/actions/workflows/ci-cd.yml)

O pagină web mică, făcută ca să învăț CI/CD cu GitHub Actions.

**Site:** https://mgorun.github.io/calculator-tva/

## Cum funcționează

1. Fac o modificare și o trimit pe `main`.
2. **CI:** GitHub rulează testele din `tva.test.js`.
3. **CD:** dacă testele trec, site-ul se publică singur. Dacă pică, rămâne online versiunea veche.

## Fișiere

| Fișier | Rol |
| --- | --- |
| `index.html` | pagina |
| `tva.js` | calculele |
| `tva.test.js` | testele |
| `.github/workflows/ci-cd.yml` | pașii automați |

## Rulare locală

`npm test` rulează testele (Node.js 22 sau mai nou).
