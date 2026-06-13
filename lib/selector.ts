import horoscopos from "@/data/horoscopos.json";
import extra from "@/data/horoscopos-extra.json";
import { Signo } from "./zodiac";

type Area = "amor" | "trabajo" | "dinero" | "salud" | "personal";

export interface HoroscopoGenerado {
  general: string;
  planeta: string;
  areaPrincipal: { titulo: string; texto: string };
  semanas: { semana1: string; semana2: string; semana3: string; semana4: string };
  energia: string;
  afirmacion: string;
  cristal: string;
  tarot: string;
  consejo: string;
  numeroSuerte: number;
  colorSuerte: string;
}

const AREA_LABELS: Record<Area, string> = {
  amor: "Amor y Relaciones",
  trabajo: "Trabajo y Carrera",
  dinero: "Dinero y Abundancia",
  salud: "Salud y Bienestar",
  personal: "Crecimiento Personal",
};

function hashCode(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function pick<T>(arr: T[], seed: number, offset = 0): T {
  return arr[(seed + offset) % arr.length];
}

export function getMesActual(): string {
  return new Date().toLocaleString("es-ES", { month: "long" });
}

export function getAnoActual(): number {
  return new Date().getFullYear();
}

export function generarHoroscopo(
  sessionId: string,
  signo: Signo,
  respuestas: Record<string, string>
): HoroscopoGenerado {
  const base = (horoscopos as Record<string, Record<string, string[]>>)[signo];
  const ext = (extra as Record<string, Record<string, string[]>>)[signo];
  if (!base || !ext) throw new Error(`No hay datos para ${signo}`);

  const seed = hashCode(sessionId);
  const area = (respuestas.area as Area) ?? "personal";

  const numeros = [3, 7, 11, 14, 21, 28, 33];
  const colores = ["Dorado", "Violeta", "Azul zafiro", "Verde esmeralda", "Plateado", "Rojo rubí", "Blanco perla"];

  return {
    general:        pick(base.general, seed, 0),
    planeta:        pick(ext.planeta,  seed, 1),
    areaPrincipal: {
      titulo: AREA_LABELS[area],
      texto:  pick(base[area] ?? base.personal, seed, 2),
    },
    semanas: {
      semana1: pick(ext.semana1, seed, 3),
      semana2: pick(ext.semana2, seed, 4),
      semana3: pick(ext.semana3, seed, 5),
      semana4: pick(ext.semana4, seed, 6),
    },
    energia:    pick(base.energia,    seed, 7),
    afirmacion: pick(ext.afirmacion,  seed, 8),
    cristal:    pick(ext.cristal,     seed, 9),
    tarot:      pick(ext.tarot,       seed, 10),
    consejo:    pick(base.consejo,    seed, 11),
    numeroSuerte: pick(numeros, seed, 12),
    colorSuerte:  pick(colores, seed, 13),
  };
}
