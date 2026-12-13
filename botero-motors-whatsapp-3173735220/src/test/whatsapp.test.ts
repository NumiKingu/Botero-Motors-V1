import { describe, expect, it } from "vitest";
import { whatsappMessage, whatsappUrl } from "@/lib/whatsapp";

describe("WhatsApp link", () => {
  const answers = {
    modelo: "Mercedes GLE",
    cuando: "Este mes",
    pago: "De contado",
    presupuesto: "$300 a $600 millones",
    inicial: "$0",
    accion: "Agendar cita para comprar",
  };
  const message = whatsappMessage(answers, {
    name: " Ana Pérez ",
    code: "+57",
    phone: "300 123 4567",
    alerts: true,
  });

  it("includes only the answers on the chosen path", () => {
    expect(message).toContain("Hola, soy Ana Pérez.");
    expect(message).toContain("• Presupuesto: $300 a $600 millones");
    expect(message).not.toContain("Cuota inicial");
    expect(message).toContain("• Mi WhatsApp: +57 300 123 4567");
  });

  it("builds a wa.me link with the encoded message", () => {
    const url = whatsappUrl("+57 324 372 3121", message);
    expect(url.startsWith("https://wa.me/573243723121?text=")).toBe(true);
    expect(decodeURIComponent(url.split("text=")[1] ?? "")).toBe(message);
  });
});
