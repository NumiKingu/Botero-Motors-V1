import { formPath, type Answers } from "@/lib/car-form";

const LABELS: Record<string, string> = {
  modelo: "Carro",
  cuando: "¿Cuándo?",
  pago: "Forma de pago",
  presupuesto: "Presupuesto",
  inicial: "Cuota inicial",
  mensual: "Cuota mensual",
  credito: "Historial crediticio",
  accion: "Siguiente paso",
};

export type Contact = { name: string; code: string; phone: string; alerts: boolean };

export function whatsappMessage(answers: Answers, contact: Contact): string {
  const lines = formPath(answers)
    .filter((key) => LABELS[key] && answers[key])
    .map((key) => `• ${LABELS[key]}: ${answers[key]}`);
  return [
    `Hola, soy ${contact.name.trim()}. Quiero recibir opciones de Botero Motors.`,
    "",
    ...lines,
    `• Mi WhatsApp: ${contact.code} ${contact.phone.trim()}`,
    `• Avisarme de vehículos similares: ${contact.alerts ? "Sí" : "No"}`,
  ].join("\n");
}

export function whatsappUrl(number: string, message: string): string {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
