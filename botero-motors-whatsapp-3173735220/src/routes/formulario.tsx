import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Pencil, LockKeyhole, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { answerQuestion, formPath, QUESTIONS, validPhone, type Answers } from "@/lib/car-form";
import { WHATSAPP_NUMBER } from "@/config/contact";
import { whatsappMessage, whatsappUrl } from "@/lib/whatsapp";
import entrega from "@/assets/cars/mercedes-gle.webp";

export const Route = createFileRoute("/formulario")({
  head: () => ({
    meta: [
      { title: "Encuentra tu carro · Botero Motors" },
      {
        name: "description",
        content:
          "Dinos qué carro buscas, cuándo y cómo quieres pagarlo en Colombia. Formulario personalizado de Botero Motors.",
      },
      { property: "og:title", content: "Encuentra tu carro · Botero Motors" },
      {
        property: "og:description",
        content: "Una selección de vehículos de lujo adaptada a tus preferencias y presupuesto.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Formulario,
});

function Formulario() {
  const [answers, setAnswers] = useState<Answers>({});
  const [editing, setEditing] = useState<string | null>(null);
  const [typing, setTyping] = useState(true);
  const [value, setValue] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("+57");
  const [alerts, setAlerts] = useState(true);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const path = formPath(answers);
  const id = editing ?? path.find((key) => !answers[key]) ?? "contacto";
  const current = QUESTIONS[id];
  const step = path.indexOf(id);
  const waLink = whatsappUrl(
    WHATSAPP_NUMBER,
    whatsappMessage(answers, { name, code, phone, alerts }),
  );

  useEffect(() => {
    setTyping(true);
    setError("");
    const timer = window.setTimeout(() => setTyping(false), 550);
    return () => window.clearTimeout(timer);
  }, [id]);
  useEffect(() => {
    if (step > 0 || done) end.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [id, typing, done]);

  function submit(v: string) {
    if (!v.trim() || !current) return;
    setAnswers((a) => answerQuestion(a, id, v));
    setEditing(null);
    setValue("");
  }
  function edit(key: string) {
    setDone(false);
    setEditing(key);
    setValue(answers[key] ?? "");
  }
  if (!current) return null;

  return (
    <div className="relative flex min-h-dvh flex-col">
      <div className="bm-form-bg" style={{ backgroundImage: `url(${entrega})` }} />
      <header className="sticky top-0 z-20 border-b border-border-subtle bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-xl items-center gap-3 px-4 py-3">
          <Button variant="bare" size="icon" asChild>
            <Link to="/" aria-label="Volver">
              <ArrowLeft />
            </Link>
          </Button>
          <span className="bm-mark h-10 w-10 text-sm">J</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-foreground-bright">
              Jorge · Botero Motors
            </p>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="bm-dot" />{" "}
              {typing && !done ? "Escribiendo…" : "En línea · responde en minutos"}
            </p>
          </div>
          <span className="shrink-0 text-xs text-muted-foreground">
            {done ? "Listo" : id === "contacto" ? "Último paso" : `${step + 1}/${path.length - 1}`}
          </span>
        </div>
        <div className="h-0.5 bg-surface-elevated">
          <div
            className="bm-brand-fill h-full transition-all duration-500"
            style={{ width: `${done ? 100 : Math.max(4, (step / path.length) * 100)}%` }}
          />
        </div>
      </header>
      <main className="relative z-10 mx-auto w-full max-w-xl flex-1 space-y-5 px-4 py-6">
        <p className="text-center text-xs text-muted-foreground">Hoy</p>
        <div className="bm-bubble max-w-[88%] rounded-xl rounded-tl-sm bg-surface-elevated px-4 py-3 text-sm">
          Hola, soy Jorge. Te hago unas preguntas rápidas para encontrar el carro ideal para ti.
        </div>
        {path
          .filter((key) => key !== "contacto" && answers[key] && key !== editing)
          .map((key) => (
            <div key={key} className="space-y-3">
              <div className="max-w-[88%] rounded-xl rounded-tl-sm bg-surface-elevated px-4 py-3 text-sm">
                {QUESTIONS[key]?.ask}
              </div>
              <div className="flex justify-end">
                <Button
                  variant="bare"
                  size="natural"
                  title="Editar respuesta"
                  onClick={() => edit(key)}
                  className="bm-brand-fill h-auto max-w-[88%] whitespace-normal rounded-xl rounded-tr-sm px-4 py-3 text-left text-primary-foreground"
                >
                  {answers[key]}
                  <Pencil className="size-3 shrink-0 opacity-60" />
                </Button>
              </div>
            </div>
          ))}
        {!done &&
          (typing ? (
            <div
              className="flex w-16 gap-1 rounded-xl bg-surface-elevated px-4 py-3"
              aria-label="Escribiendo"
            >
              {[0, 1, 2].map((d) => (
                <span key={d} className="bm-typing-dot size-2 rounded-full bg-muted-foreground" />
              ))}
            </div>
          ) : (
            <>
              <div className="bm-bubble max-w-[88%] rounded-xl rounded-tl-sm bg-surface-elevated px-4 py-3 text-sm">
                {current.ask}
                {id === "modelo" && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    Escribe marca y modelo, o toca una opción
                  </p>
                )}
              </div>
              {id !== "contacto" && current.options && (
                <div
                  className={`bm-bubble grid gap-2 ${id === "modelo" ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-2"}`}
                >
                  {current.options.map((o) => (
                    <Button
                      key={o}
                      variant="outline"
                      size="natural"
                      onClick={() => submit(o)}
                      className="min-h-12 justify-between whitespace-normal border-border bg-surface px-4 py-3 text-left text-sm hover:border-primary-light"
                    >
                      {o}
                      <Check className="shrink-0 text-muted-foreground" />
                    </Button>
                  ))}
                </div>
              )}
              {id === "contacto" && (
                <form
                  className="bm-bubble space-y-4 pb-4"
                  noValidate
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (name.trim().length < 2) {
                      setError("Escribe tu nombre completo.");
                      return;
                    }
                    if (!validPhone(code, phone)) {
                      setError(
                        code === "+57"
                          ? "Escribe un celular colombiano de 10 dígitos (empieza por 3)."
                          : "Revisa tu número de WhatsApp.",
                      );
                      return;
                    }
                    setError("");
                    window.open(waLink, "_blank", "noopener");
                    setDone(true);
                    setAnswers((a) => ({ ...a, contacto: name.trim() }));
                  }}
                >
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm">
                      Nombre
                    </label>
                    <input
                      id="name"
                      autoComplete="name"
                      maxLength={60}
                      placeholder="Tu nombre"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bm-contact-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm">
                      Celular / WhatsApp
                    </label>
                    <div className="flex gap-2">
                      <select
                        aria-label="Código de país"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        className="w-28 shrink-0 rounded-lg border border-input bg-surface px-2 text-sm"
                      >
                        {[
                          ["+57", "CO"],
                          ["+1", "US"],
                          ["+52", "MX"],
                          ["+58", "VE"],
                          ["+593", "EC"],
                          ["+51", "PE"],
                          ["+54", "AR"],
                          ["+56", "CL"],
                          ["+34", "ES"],
                        ].map(([c, label]) => (
                          <option key={c} value={c}>
                            {label} {c}
                          </option>
                        ))}
                      </select>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel-national"
                        maxLength={20}
                        placeholder={code === "+57" ? "300 123 4567" : "Número"}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="bm-contact-input"
                      />
                    </div>
                  </div>
                  <label className="flex items-start gap-3 text-sm text-secondary-foreground">
                    <input
                      type="checkbox"
                      checked={alerts}
                      onChange={(e) => setAlerts(e.target.checked)}
                      className="mt-1 size-4 shrink-0 accent-primary"
                    />
                    <span>
                      También quiero que Botero Motors me avise cuando lleguen vehículos similares.
                    </span>
                  </label>
                  {error && (
                    <p role="alert" className="text-sm text-destructive">
                      {error}
                    </p>
                  )}
                  <Button variant="chrome" size="natural" className="w-full" type="submit">
                    Recibir mis opciones <ArrowRight />
                  </Button>
                  <p className="flex justify-center gap-2 text-xs text-muted-foreground">
                    <LockKeyhole className="size-3" /> Solo te escribo para enviarte opciones. Sin
                    spam.
                  </p>
                </form>
              )}
            </>
          ))}
        {done && (
          <section className="bm-bubble py-8 text-center">
            <span className="bm-mark mx-auto size-16">
              <Check className="size-7" />
            </span>
            <h1 className="mt-5 text-2xl">¡Listo, {name.trim().split(/\s+/)[0]}!</h1>
            <p className="mt-3 text-secondary-foreground">
              Tu selección de {answers["modelo"]} está lista.
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Te abrimos WhatsApp con tu solicitud. Si no se abrió, toca el botón.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Button
                variant="secondary"
                size="lg"
                className="h-auto whitespace-normal py-4"
                asChild
              >
                <a href={waLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle /> Escríbeme por WhatsApp ahora
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/">Ver entregas y showroom</Link>
              </Button>
            </div>
          </section>
        )}
        <div ref={end} />
      </main>
      {!done && id === "modelo" && !typing && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit(value);
          }}
          className="bm-composer sticky bottom-0 z-20 border-t border-border-subtle bg-background/95 backdrop-blur-md"
        >
          <div className="mx-auto flex max-w-xl gap-2 p-3">
            <input
              aria-label="Marca y modelo"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Ej. Mercedes-Benz GLE 350"
              maxLength={80}
              className="bm-contact-input"
            />
            <Button
              variant="chrome"
              size="natural"
              type="submit"
              disabled={!value.trim()}
              aria-label="Enviar"
              className="size-12 shrink-0 rounded-full p-0"
            >
              <ArrowRight />
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
