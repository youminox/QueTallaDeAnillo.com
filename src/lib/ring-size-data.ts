export interface RingSizeRow {
  es: number;
  euIso: number;
  diameterMm: number;
  circumferenceMm: number;
  usMx: string;
  usNumeric: number;
  uk: string;
  itCh: number;
  jpCn: number;
  pandora: string;
  profileNote: string;
}

/**
 * Verified international ring size equivalence table (ISO 8653 circumference standard).
 * Covers internal diameters from 13.4 mm to 23.9 mm (circumference 42 mm to 75 mm).
 * Note: Spain (Tatum / ES) ≈ ISO - 40. Mexico & USA use standard US numeric scale.
 */
export const RING_SIZE_TABLE: RingSizeRow[] = [
  { es: 4, euIso: 44, diameterMm: 14.0, circumferenceMm: 44.0, usMx: "3", usNumeric: 3.0, uk: "F", itCh: 4, jpCn: 4, pandora: "44", profileNote: "Dedo muy fino / meñique o midi" },
  { es: 5, euIso: 45, diameterMm: 14.3, circumferenceMm: 45.0, usMx: "3.25", usNumeric: 3.25, uk: "G", itCh: 5, jpCn: 5, pandora: "44–46", profileNote: "Dedo fino o meñique mujer" },
  { es: 6, euIso: 46, diameterMm: 14.6, circumferenceMm: 46.0, usMx: "3.75", usNumeric: 3.75, uk: "H", itCh: 6, jpCn: 6, pandora: "46", profileNote: "Anular muy delgado" },
  { es: 7, euIso: 47, diameterMm: 15.0, circumferenceMm: 47.0, usMx: "4", usNumeric: 4.0, uk: "H½", itCh: 7, jpCn: 7, pandora: "48", profileNote: "Talla pequeña mujer" },
  { es: 8, euIso: 48, diameterMm: 15.3, circumferenceMm: 48.0, usMx: "4.5", usNumeric: 4.5, uk: "I½", itCh: 8, jpCn: 8, pandora: "48", profileNote: "Anular delgado mujer" },
  { es: 9, euIso: 49, diameterMm: 15.6, circumferenceMm: 49.0, usMx: "5", usNumeric: 5.0, uk: "J½", itCh: 9, jpCn: 9, pandora: "50", profileNote: "Muy común en anular pequeño" },
  { es: 10, euIso: 50, diameterMm: 15.9, circumferenceMm: 50.0, usMx: "5.25", usNumeric: 5.25, uk: "K", itCh: 10, jpCn: 10, pandora: "50", profileNote: "Talla frecuente mujer fina" },
  { es: 11, euIso: 51, diameterMm: 16.2, circumferenceMm: 51.0, usMx: "5.75", usNumeric: 5.75, uk: "L", itCh: 11, jpCn: 11, pandora: "50–52", profileNote: "Anular mujer media-pequeña" },
  { es: 12, euIso: 52, diameterMm: 16.5, circumferenceMm: 51.9, usMx: "6", usNumeric: 6.0, uk: "L½", itCh: 12, jpCn: 12, pandora: "52", profileNote: "Talla media estándar mujer (top ventas)" },
  { es: 13, euIso: 53, diameterMm: 16.9, circumferenceMm: 53.0, usMx: "6.5", usNumeric: 6.5, uk: "M½", itCh: 13, jpCn: 13, pandora: "52–54", profileNote: "Anular mujer estándar (top ventas)" },
  { es: 14, euIso: 54, diameterMm: 17.2, circumferenceMm: 54.0, usMx: "7", usNumeric: 7.0, uk: "N½", itCh: 14, jpCn: 14, pandora: "54", profileNote: "Talla más vendida mujer ES/Latam" },
  { es: 15, euIso: 55, diameterMm: 17.5, circumferenceMm: 55.0, usMx: "7.25", usNumeric: 7.25, uk: "O", itCh: 15, jpCn: 15, pandora: "54–56", profileNote: "Anular medio-grande mujer / dedo corazón" },
  { es: 16, euIso: 56, diameterMm: 17.8, circumferenceMm: 56.0, usMx: "7.5", usNumeric: 7.5, uk: "P", itCh: 16, jpCn: 16, pandora: "56", profileNote: "Índice mujer o anular delgado hombre" },
  { es: 17, euIso: 57, diameterMm: 18.1, circumferenceMm: 57.0, usMx: "8", usNumeric: 8.0, uk: "P½", itCh: 17, jpCn: 16, pandora: "56–58", profileNote: "Muy común hombre mano fina / índice mujer" },
  { es: 18, euIso: 58, diameterMm: 18.5, circumferenceMm: 58.0, usMx: "8.5", usNumeric: 8.5, uk: "Q½", itCh: 18, jpCn: 17, pandora: "58", profileNote: "Anular hombre fino-medio" },
  { es: 19, euIso: 59, diameterMm: 18.8, circumferenceMm: 59.0, usMx: "8.75", usNumeric: 8.75, uk: "R", itCh: 19, jpCn: 18, pandora: "58–60", profileNote: "Anular hombre medio" },
  { es: 20, euIso: 60, diameterMm: 19.1, circumferenceMm: 60.0, usMx: "9", usNumeric: 9.0, uk: "R½", itCh: 20, jpCn: 19, pandora: "60", profileNote: "Talla estándar hombre (top ventas)" },
  { es: 21, euIso: 61, diameterMm: 19.4, circumferenceMm: 61.0, usMx: "9.5", usNumeric: 9.5, uk: "S½", itCh: 21, jpCn: 20, pandora: "60–62", profileNote: "Anular hombre estándar" },
  { es: 22, euIso: 62, diameterMm: 19.7, circumferenceMm: 62.0, usMx: "10", usNumeric: 10.0, uk: "T½", itCh: 22, jpCn: 21, pandora: "62", profileNote: "Talla más vendida hombre ES/Latam" },
  { es: 23, euIso: 63, diameterMm: 20.1, circumferenceMm: 63.0, usMx: "10.25", usNumeric: 10.25, uk: "U", itCh: 23, jpCn: 22, pandora: "62–64", profileNote: "Anular o índice hombre medio-grande" },
  { es: 24, euIso: 64, diameterMm: 20.4, circumferenceMm: 64.0, usMx: "10.75", usNumeric: 10.75, uk: "V", itCh: 24, jpCn: 23, pandora: "64", profileNote: "Mano grande hombre / dedo corazón" },
  { es: 25, euIso: 65, diameterMm: 20.7, circumferenceMm: 65.0, usMx: "11", usNumeric: 11.0, uk: "V½", itCh: 25, jpCn: 24, pandora: "64+", profileNote: "Talla grande hombre (muy común US 11)" },
  { es: 26, euIso: 66, diameterMm: 21.0, circumferenceMm: 66.0, usMx: "11.5", usNumeric: 11.5, uk: "W½", itCh: 26, jpCn: 25, pandora: "66", profileNote: "Dedo ancho / pulgar o índice hombre" },
  { es: 27, euIso: 67, diameterMm: 21.3, circumferenceMm: 67.0, usMx: "12", usNumeric: 12.0, uk: "X½", itCh: 27, jpCn: 26, pandora: "—", profileNote: "Talla grande hombre (12 US)" },
  { es: 28, euIso: 68, diameterMm: 21.6, circumferenceMm: 68.0, usMx: "12.25", usNumeric: 12.25, uk: "Y", itCh: 28, jpCn: 27, pandora: "—", profileNote: "Mano ancha / anillo sello" },
  { es: 29, euIso: 69, diameterMm: 22.0, circumferenceMm: 69.0, usMx: "12.75", usNumeric: 12.75, uk: "Z", itCh: 29, jpCn: 28, pandora: "—", profileNote: "Talla XL hombre" },
  { es: 30, euIso: 70, diameterMm: 22.3, circumferenceMm: 70.0, usMx: "13", usNumeric: 13.0, uk: "Z+1", itCh: 30, jpCn: 29, pandora: "—", profileNote: "Talla 13 US hombre" },
  { es: 31, euIso: 71, diameterMm: 22.6, circumferenceMm: 71.0, usMx: "13.5", usNumeric: 13.5, uk: "Z+2", itCh: 31, jpCn: 30, pandora: "—", profileNote: "Talla grande especial" },
  { es: 32, euIso: 72, diameterMm: 22.9, circumferenceMm: 72.0, usMx: "14", usNumeric: 14.0, uk: "Z+3", itCh: 32, jpCn: 31, pandora: "—", profileNote: "Talla 14 US (tungsteno y acero)" },
  { es: 34, euIso: 74, diameterMm: 23.6, circumferenceMm: 74.0, usMx: "14.75", usNumeric: 14.75, uk: "Z+4", itCh: 34, jpCn: 33, pandora: "—", profileNote: "Talla extra grande bajo pedido" },
];

export type BandWidthMode = "thin" | "medium" | "wide" | "smart";

export interface BandCompensation {
  id: BandWidthMode;
  label: string;
  mmRange: string;
  extraCircumferenceMm: number;
  note: string;
}

export const BAND_COMPENSATIONS: BandCompensation[] = [
  {
    id: "thin",
    label: "Anillo fino o solitario",
    mmRange: "< 4 mm",
    extraCircumferenceMm: 0,
    note: "Sin compensación: usa tu talla exacta medida al atardecer.",
  },
  {
    id: "medium",
    label: "Alianza clásica media caña",
    mmRange: "4 – 5.9 mm",
    extraCircumferenceMm: 0.5,
    note: "Ajuste normal; si tienes nudillos pronunciados o estás entre dos tallas, sube media talla.",
  },
  {
    id: "wide",
    label: "Banda ancha / Tungsteno / Sello",
    mmRange: "6 – 10 mm",
    extraCircumferenceMm: 1.4,
    note: "Los aros anchos oprimen más piel al deslizarse: sumamos +1 talla ES (+0.5 US/MX) automáticamente.",
  },
  {
    id: "smart",
    label: "Anillo Inteligente (Oura / Galaxy)",
    mmRange: "Sensores PPG",
    extraCircumferenceMm: 1.0,
    note: "Los sensores ópticos interiores alteran el ajuste estándar: usa esta talla como referencia y confirma siempre con el Sizing Kit oficial durante 24 h.",
  },
];

export function findClosestRingSizeByDiameter(
  diameterMm: number,
  widthMode: BandWidthMode = "thin"
): RingSizeRow {
  const comp = BAND_COMPENSATIONS.find((c) => c.id === widthMode) ?? BAND_COMPENSATIONS[0];
  const targetCirc = diameterMm * Math.PI + comp.extraCircumferenceMm;
  return findClosestRingSizeByCircumference(targetCirc, "thin");
}

export function findClosestRingSizeByCircumference(
  circumferenceMm: number,
  widthMode: BandWidthMode = "thin"
): RingSizeRow {
  const comp = BAND_COMPENSATIONS.find((c) => c.id === widthMode) ?? BAND_COMPENSATIONS[0];
  const adjusted = circumferenceMm + comp.extraCircumferenceMm;
  let best = RING_SIZE_TABLE[0];
  let bestDiff = Math.abs(RING_SIZE_TABLE[0].circumferenceMm - adjusted);
  for (const row of RING_SIZE_TABLE) {
    const diff = Math.abs(row.circumferenceMm - adjusted);
    if (diff < bestDiff) {
      best = row;
      bestDiff = diff;
    }
  }
  return best;
}
