import { describe, expect, it } from "vitest";
import { answerQuestion, formPath, validPhone } from "@/lib/car-form";
describe("Reference form branches", () => {
  it("asks for purchase budget for cash payment", () => {
    expect(formPath({ pago: "De contado" })).toEqual([
      "modelo",
      "cuando",
      "pago",
      "presupuesto",
      "accion",
      "contacto",
    ]);
  });
  it.each(["Financiamiento", "Leasing", "Quiero comparar opciones"])(
    "asks for down payment, monthly budget and credit for %s",
    (pago) => {
      expect(formPath({ pago })).toEqual([
        "modelo",
        "cuando",
        "pago",
        "inicial",
        "mensual",
        "credito",
        "accion",
        "contacto",
      ]);
    },
  );
  it("removes incompatible answers when editing payment", () => {
    const answers = answerQuestion(
      { pago: "De contado", presupuesto: "$600 millones o más", modelo: "Porsche" },
      "pago",
      "Leasing",
    );
    expect(answers["presupuesto"]).toBeUndefined();
    expect(answers["modelo"]).toBe("Porsche");
    expect(formPath(answers)).toContain("credito");
  });
  it("validates Colombian mobile phones", () => {
    expect(validPhone("+57", "300 123 4567")).toBe(true);
    expect(validPhone("+57", "601 123 4567")).toBe(false);
    expect(validPhone("+57", "300123")).toBe(false);
  });
  it("validates ten digit US phones", () => {
    expect(validPhone("+1", "(305) 555-1234")).toBe(true);
    expect(validPhone("+1", "305555")).toBe(false);
  });
});
