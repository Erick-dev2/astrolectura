export type Signo =
  | "aries" | "tauro" | "geminis" | "cancer"
  | "leo" | "virgo" | "libra" | "escorpio"
  | "sagitario" | "capricornio" | "acuario" | "piscis";

export const SIGNOS_INFO: Record<Signo, { nombre: string; emoji: string; elemento: string; fechas: string }> = {
  aries:       { nombre: "Aries",       emoji: "♈", elemento: "Fuego",  fechas: "21 Mar – 19 Abr" },
  tauro:       { nombre: "Tauro",       emoji: "♉", elemento: "Tierra", fechas: "20 Abr – 20 May" },
  geminis:     { nombre: "Géminis",     emoji: "♊", elemento: "Aire",   fechas: "21 May – 20 Jun" },
  cancer:      { nombre: "Cáncer",      emoji: "♋", elemento: "Agua",   fechas: "21 Jun – 22 Jul" },
  leo:         { nombre: "Leo",         emoji: "♌", elemento: "Fuego",  fechas: "23 Jul – 22 Ago" },
  virgo:       { nombre: "Virgo",       emoji: "♍", elemento: "Tierra", fechas: "23 Ago – 22 Sep" },
  libra:       { nombre: "Libra",       emoji: "♎", elemento: "Aire",   fechas: "23 Sep – 22 Oct" },
  escorpio:    { nombre: "Escorpio",    emoji: "♏", elemento: "Agua",   fechas: "23 Oct – 21 Nov" },
  sagitario:   { nombre: "Sagitario",   emoji: "♐", elemento: "Fuego",  fechas: "22 Nov – 21 Dic" },
  capricornio: { nombre: "Capricornio", emoji: "♑", elemento: "Tierra", fechas: "22 Dic – 19 Ene" },
  acuario:     { nombre: "Acuario",     emoji: "♒", elemento: "Aire",   fechas: "20 Ene – 18 Feb" },
  piscis:      { nombre: "Piscis",      emoji: "♓", elemento: "Agua",   fechas: "19 Feb – 20 Mar" },
};

export function calcularSigno(fechaNacimiento: string): Signo {
  const fecha = new Date(fechaNacimiento);
  const mes = fecha.getMonth() + 1;
  const dia = fecha.getDate();

  if ((mes === 3 && dia >= 21) || (mes === 4 && dia <= 19)) return "aries";
  if ((mes === 4 && dia >= 20) || (mes === 5 && dia <= 20)) return "tauro";
  if ((mes === 5 && dia >= 21) || (mes === 6 && dia <= 20)) return "geminis";
  if ((mes === 6 && dia >= 21) || (mes === 7 && dia <= 22)) return "cancer";
  if ((mes === 7 && dia >= 23) || (mes === 8 && dia <= 22)) return "leo";
  if ((mes === 8 && dia >= 23) || (mes === 9 && dia <= 22)) return "virgo";
  if ((mes === 9 && dia >= 23) || (mes === 10 && dia <= 22)) return "libra";
  if ((mes === 10 && dia >= 23) || (mes === 11 && dia <= 21)) return "escorpio";
  if ((mes === 11 && dia >= 22) || (mes === 12 && dia <= 21)) return "sagitario";
  if ((mes === 12 && dia >= 22) || (mes === 1 && dia <= 19)) return "capricornio";
  if ((mes === 1 && dia >= 20) || (mes === 2 && dia <= 18)) return "acuario";
  return "piscis";
}

