export const PRECIO_LANZAMIENTO_MXN = 20;
export const PRECIO_REGULAR_MXN = 100;

// Termina la oferta de lanzamiento — después el precio sube a $100 MXN de verdad
export const FECHA_AUMENTO_PRECIO = "2026-06-24T23:59:59-06:00";

export function getPrecioActualMXN(): number {
  return Date.now() < new Date(FECHA_AUMENTO_PRECIO).getTime()
    ? PRECIO_LANZAMIENTO_MXN
    : PRECIO_REGULAR_MXN;
}
