import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Clock3, ShieldCheck, Hand } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Stories } from "@/components/site/Stories";
import { Deck } from "@/components/site/Deck";
import { CARS } from "@/components/site/data";
import logo from "@/assets/logo-botero-motors.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Botero Motors · Carros de lujo en Colombia" },
      {
        name: "description",
        content:
          "Encuentra tu próximo carro de lujo en Colombia con Botero Motors. Cuéntanos tus preferencias y presupuesto para recibir opciones a tu medida.",
      },
      { property: "og:title", content: "Botero Motors · Carros de lujo en Colombia" },
      {
        property: "og:description",
        content:
          "Entregas, showroom y atención personalizada para encontrar tu próximo carro de lujo en Colombia.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const STEPS = [
  {
    title: "Cuéntame qué buscas",
    text: "Modelo, cuándo y cómo piensas pagarlo. Todo con un toque.",
  },
  {
    title: "Te envío opciones",
    text: "Por WhatsApp, con números que se ajustan a tu presupuesto.",
  },
  { title: "Recibes tus llaves", text: "Agendamos la cita y te entregamos tu carro en Colombia." },
];

function Index() {
  const [open, setOpen] = useState<number | null>(null);
  const [sticky, setSticky] = useState(false);
  const cta = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("is-in");
        }),
      { threshold: 0.1 },
    );
    document.querySelectorAll(".bm-reveal").forEach((el) => reveal.observe(el));
    const observer = new IntersectionObserver(([e]) => setSticky(e ? !e.isIntersecting : false));
    if (cta.current) observer.observe(cta.current);
    return () => {
      reveal.disconnect();
      observer.disconnect();
    };
  }, []);
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-border-subtle bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-3 px-5 py-4 lg:px-12">
          <Button variant="bare" size="natural" asChild>
            <Link to="/" aria-label="Botero Motors, inicio" className="min-w-0 justify-start">
              <img
                src={logo}
                alt="Botero Motors"
                width={640}
                height={120}
                className="h-7 w-auto sm:h-9"
              />
            </Link>
          </Button>
          <Button variant="chrome" size="natural" asChild className="bm-btn-sm shrink-0">
            <Link to="/formulario">
              Empezar <ArrowRight />
            </Link>
          </Button>
        </div>
      </header>
      <main>
        <Stories open={open} onOpen={setOpen} />
        <section className="bm-hero">
          <div className="bm-rise min-w-0">
            <p className="flex items-center gap-2 text-xs font-medium text-primary-light">
              <span className="bm-dot" /> Atención personalizada en Colombia
            </p>
            <h1 className="bm-hero-title mt-4">
              Encuentra tu próximo <span className="text-gradient-chrome">carro de lujo</span> en
              Colombia
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-secondary-foreground sm:text-base">
              Cuéntame qué carro tienes en mente y qué presupuesto manejas. Te ayudo a encontrar
              opciones que se ajusten a lo que buscas.
            </p>
            <div ref={cta} className="mt-6">
              <Button
                variant="chrome"
                size="natural"
                asChild
                className="bm-btn-lg w-full sm:w-auto"
              >
                <Link to="/formulario">
                  Empezar ahora <ArrowRight />
                </Link>
              </Button>
            </div>
            <ul className="mt-5 flex flex-wrap gap-3 text-xs text-muted-foreground">
              <li className="flex items-center gap-1.5">
                <Clock3 className="size-4 text-primary-light" />1 minuto
              </li>
              <li className="flex items-center gap-1.5">
                <Hand className="size-4 text-primary-light" />
                Respuestas de un toque
              </li>
              <li className="flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-primary-light" />
                Sin compromiso
              </li>
            </ul>
          </div>
          <div className="min-w-0">
            <Deck />
          </div>
        </section>
        <section className="border-y border-border-subtle bg-surface py-8">
          <div className="px-5 text-center">
            <p className="mb-3 text-xs font-semibold text-primary-light">Cómo funciona</p>
            <h2 className="text-xl sm:text-3xl">
              De la idea a tu <span className="text-gradient-chrome">garage</span>
            </h2>
            <div className="bm-divider" />
          </div>
          <ol className="mx-auto mt-10 grid max-w-5xl gap-10 px-5 min-[900px]:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="bm-reveal text-center">
                <span className="bm-mark mx-auto mb-5 size-14 text-xl">{i + 1}</span>
                <h3 className="text-sm sm:text-base">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-[30ch] text-sm leading-relaxed text-secondary-foreground">
                  {s.text}
                </p>
              </li>
            ))}
          </ol>
        </section>
        <section className="overflow-hidden py-14">
          <div className="bm-reveal px-5 text-center">
            <p className="mb-3 text-xs font-semibold text-primary-light">Showroom</p>
            <h2 className="text-xl sm:text-3xl">
              Entregas y <span className="text-gradient-chrome">disponibles</span>
            </h2>
            <div className="bm-divider" />
          </div>
          <div className="bm-marquee mt-9 overflow-hidden">
            <div className="bm-marquee-track">
              {[...CARS, ...CARS].map((c, i) => (
                <Button
                  variant="bare"
                  size="natural"
                  key={i}
                  onClick={() => setOpen(i % CARS.length)}
                  aria-label={`Ver ${c.caption}`}
                  tabIndex={i >= CARS.length ? -1 : 0}
                  className="bm-marquee-item relative aspect-[9/15] w-[150px] shrink-0 overflow-hidden rounded-lg border border-border bg-surface min-[900px]:w-[190px]"
                >
                  <img
                    src={c.img}
                    alt={c.caption}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute inset-x-0 bottom-0 whitespace-normal bg-linear-to-t from-background/90 to-transparent px-3 pb-3 pt-8 text-left font-display text-[10px] font-semibold text-foreground-bright">
                    {c.caption}
                  </span>
                </Button>
              ))}
            </div>
          </div>
        </section>
        <section className="bm-reveal mx-auto max-w-2xl px-5 pb-6 pt-4 text-center">
          <h2 className="text-xl sm:text-3xl">
            ¿Listo para tu <span className="text-gradient-chrome">próximo carro</span>?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-secondary-foreground sm:text-base">
            Responde unas preguntas rápidas y te envío opciones por WhatsApp.
          </p>
          <Button variant="chrome" size="natural" asChild className="bm-btn-lg mt-7">
            <Link to="/formulario">
              Empezar ahora <ArrowRight />
            </Link>
          </Button>
        </section>
        <footer className="mt-10 border-t border-border-subtle px-5 pb-28 pt-10 text-center text-xs text-muted-foreground min-[900px]:pb-10">
          <p>© 2026 Botero Motors · Colombia</p>
          <p className="mt-2">Tus datos solo se usan para enviarte opciones. Sin spam.</p>
        </footer>
      </main>
      {sticky && (
        <div className="bm-sticky-cta fixed inset-x-0 bottom-0 z-30 bg-background/95 p-3 backdrop-blur-md min-[900px]:hidden">
          <Button variant="chrome" size="natural" asChild className="w-full">
            <Link to="/formulario">
              Empezar ahora <ArrowRight />
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
