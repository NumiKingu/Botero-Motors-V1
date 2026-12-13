import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CARS } from "./data";
import logo from "@/assets/logo-botero-motors.webp";

export function Stories({
  open,
  onOpen,
}: {
  open: number | null;
  onOpen: (value: number | null) => void;
}) {
  const [seen, setSeen] = useState<Set<number>>(new Set());
  const [paused, setPaused] = useState(false);
  const dialog = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const car = open === null ? undefined : CARS[open];
  const next = () => onOpen(open === null || open >= CARS.length - 1 ? null : open + 1);
  const previous = () => onOpen(Math.max(0, (open ?? 0) - 1));

  useEffect(() => {
    if (open === null) return;
    setSeen((s) => new Set(s).add(open));
    setPaused(false);
  }, [open]);
  useEffect(() => {
    if (open === null) return;
    const prior = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.querySelector<HTMLButtonElement>('[aria-label="Cerrar"]')?.focus();
    return () => {
      document.body.style.overflow = overflow;
      if (prior instanceof HTMLElement) prior.focus();
    };
  }, [open === null]);
  useEffect(() => {
    if (open === null || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const timer = window.setTimeout(() => onOpen(open >= CARS.length - 1 ? null : open + 1), 5000);
    return () => window.clearTimeout(timer);
  }, [open, paused, onOpen]);

  return (
    <>
      <nav
        aria-label="Historias del showroom"
        className="bm-stories-track mx-auto flex max-w-5xl gap-4 overflow-x-auto px-5 py-5 sm:justify-center"
      >
        {CARS.map((c, i) => (
          <Button
            variant="bare"
            size="natural"
            key={c.name}
            onClick={() => onOpen(i)}
            className={`bm-pop h-auto shrink-0 flex-col gap-1.5 ${i === 0 ? "bm-story-featured" : ""} ${seen.has(i) ? "bm-story-seen" : ""}`}
            aria-label={`Ver historia ${c.name}`}
          >
            <span className="bm-story-ring block">
              <img
                src={c.img}
                alt=""
                className="h-full w-full rounded-full border-2 border-background object-cover"
              />
            </span>
            <span className="text-xs text-secondary-foreground">{c.name}</span>
          </Button>
        ))}
      </nav>
      {car &&
        createPortal(
          <div
            ref={dialog}
            className="fixed inset-0 z-50 grid place-items-center bg-background"
            role="dialog"
            aria-modal="true"
            aria-label="Historia"
            onKeyDown={(e) => {
              if (e.key === "Escape") onOpen(null);
              if (e.key === "ArrowRight") next();
              if (e.key === "ArrowLeft") previous();
              if (e.key === "Tab") {
                const items = dialog.current?.querySelectorAll<HTMLElement>("button, a");
                const first = items?.[0];
                const last = items?.[items.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                  e.preventDefault();
                  last?.focus();
                }
                if (!e.shiftKey && document.activeElement === last) {
                  e.preventDefault();
                  first?.focus();
                }
              }
            }}
          >
            <div
              className={`bm-viewer relative h-full w-full max-w-[480px] overflow-hidden bg-surface ${paused ? "is-paused" : ""}`}
              onPointerDown={(e) => {
                touchStart.current = { x: e.clientX, y: e.clientY };
              }}
              onPointerUp={(e) => {
                const start = touchStart.current;
                touchStart.current = null;
                if (!start) return;
                if (e.clientY - start.y > 100) onOpen(null);
                else if (Math.abs(e.clientX - start.x) > 70)
                  e.clientX < start.x ? next() : previous();
              }}
            >
              <img
                key={open}
                src={car.img}
                alt={car.caption}
                className="bm-kenburns absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 top-0 z-10 flex gap-1 p-3" aria-hidden="true">
                {CARS.map((_, i) => (
                  <div key={i} className="h-0.5 flex-1 overflow-hidden rounded bg-foreground/30">
                    <div
                      key={`${open}-${i}`}
                      className={`h-full bg-foreground-bright ${i === open ? "bm-bar-run w-0" : i < (open ?? 0) ? "w-full" : "w-0"}`}
                    />
                  </div>
                ))}
              </div>
              <div className="absolute inset-x-0 top-5 z-20 flex items-center justify-between gap-2 px-4">
                <img src={logo} alt="Botero Motors" className="h-6 w-auto drop-shadow" />
                <div className="flex">
                  <Button
                    variant="bare"
                    size="icon"
                    title={paused ? "Reproducir" : "Pausar"}
                    aria-label={paused ? "Reproducir" : "Pausar"}
                    onClick={() => setPaused((p) => !p)}
                  >
                    {paused ? <Play /> : <Pause />}
                  </Button>
                  <Button
                    variant="bare"
                    size="icon"
                    onClick={() => onOpen(null)}
                    aria-label="Cerrar"
                  >
                    <X />
                  </Button>
                </div>
              </div>
              <Button
                variant="bare"
                size="natural"
                className="absolute inset-y-24 left-0 z-[5] w-1/3 justify-start px-3"
                aria-label="Anterior"
                onClick={previous}
              >
                <ChevronLeft />
              </Button>
              <Button
                variant="bare"
                size="natural"
                className="absolute inset-y-24 right-0 z-[5] w-1/3 justify-end px-3"
                aria-label="Siguiente"
                onClick={next}
              >
                <ChevronRight />
              </Button>
              <div className="absolute inset-x-0 bottom-0 z-10 bg-linear-to-t from-background to-transparent p-6 pb-10">
                <p className="mb-4 font-display text-lg text-foreground-bright">{car.caption}</p>
                <Button variant="chrome" size="natural" asChild className="w-full">
                  <Link to="/formulario">Quiero uno así</Link>
                </Button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
