export type Answers = Record<string, string>;
export const QUESTIONS: Record<string, { ask: string; options?: string[] }> = {
  modelo: {
    ask: "¿Qué carro te gustaría comprar?",
    options: [
      "Mercedes Clase G",
      "Mercedes-AMG G 63",
      "Mercedes GLS",
      "Mercedes GLE",
      "Mercedes GLC",
      "Mercedes Clase S",
      "Mercedes-Maybach",
      "Mercedes Clase E",
      "Mercedes Clase C",
      "Mercedes CLE",
      "Mercedes-AMG GT",
      "Mercedes-AMG SL",
      "Mercedes EQS",
    ],
  },
  cuando: {
    ask: "¿Cuándo te gustaría comprarlo?",
    options: ["Esta semana", "Este mes", "En 1 a 3 meses", "Solo estoy explorando"],
  },
  pago: {
    ask: "¿Cómo piensas pagarlo?",
    options: ["Financiamiento", "Leasing", "De contado", "Quiero comparar opciones"],
  },
  presupuesto: {
    ask: "¿Qué presupuesto tienes pensado para la compra?",
    options: [
      "Menos de $150 millones",
      "$150 a $300 millones",
      "$300 a $600 millones",
      "$600 millones o más",
    ],
  },
  inicial: {
    ask: "¿Cuánto tienes pensado dar de inicial?",
    options: ["$0", "Menos de $20 millones", "$20 a $50 millones", "$50 millones o más"],
  },
  mensual: {
    ask: "¿Con qué pago mensual te sentirías cómodo?",
    options: [
      "Menos de $2 millones",
      "$2 a $3,5 millones",
      "$3,5 a $5 millones",
      "$5 millones o más",
    ],
  },
  credito: {
    ask: "¿Cómo describirías tu historial crediticio?",
    options: ["Excelente", "Bueno", "Regular", "Malo", "Nuevo", "No estoy seguro"],
  },
  accion: {
    ask: "Si encontramos el carro que buscas y los números te funcionan, ¿qué te gustaría hacer?",
    options: [
      "Agendar cita para comprar",
      "Revisar una propuesta primero",
      "Recibir opciones más adelante",
    ],
  },
  contacto: { ask: "¿Cómo te llamas y a qué número puedo enviarte las opciones?" },
};
export function formPath(answers: Answers): string[] {
  return [
    "modelo",
    "cuando",
    "pago",
    ...(answers["pago"] === "De contado" ? ["presupuesto"] : ["inicial", "mensual", "credito"]),
    "accion",
    "contacto",
  ];
}
export function answerQuestion(answers: Answers, id: string, value: string): Answers {
  const next = { ...answers, [id]: value.trim() };
  if (id === "pago" && value !== answers["pago"]) {
    for (const key of ["presupuesto", "inicial", "mensual", "credito"]) delete next[key];
  }
  return next;
}
export function validPhone(code: string, phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  if (code === "+57") return /^3\d{9}$/.test(digits);
  if (code === "+1") return digits.length === 10;
  return digits.length >= 7 && digits.length <= 12;
}
