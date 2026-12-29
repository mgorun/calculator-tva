// Cotele de TVA din România (procente)
export const COTA_STANDARD = 19;
export const COTA_REDUSA = 11;

// Rotunjește la 2 zecimale (bani)
function rotunjeste(suma) {
  return Math.round((suma + Number.EPSILON) * 100) / 100;
}

// Pornește de la prețul fără TVA
export function adaugaTva(pretFaraTva, cota = COTA_STANDARD) {
  const fara = rotunjeste(pretFaraTva);
  const tva = rotunjeste((fara * cota) / 100);
  return { fara, tva, total: rotunjeste(fara + tva) };
}

// Pornește de la prețul cu TVA inclus
export function extrageTva(pretCuTva, cota = COTA_STANDARD) {
  const total = rotunjeste(pretCuTva);
  const fara = rotunjeste(total / (1 + cota / 100));
  return { fara, tva: rotunjeste(total - fara), total };
}
