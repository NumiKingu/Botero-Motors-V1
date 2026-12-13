import { useEffect, useRef, useState } from "react";
import { KeyRound } from "lucide-react";
import { CARS } from "./data";

export function Deck() {
  const [order, setOrder] = useState(CARS.map((_, i) => i));
  const [flying, setFlying] = useState<number | null>(null);
  const startX = useRef<number | null>(null);

  const advance = () => {
    if (flying !== null) return;
    const top = order[0];
    if (top === undefined) return;
    setFlying(top);
    setTimeout(() => {
      setOrder((o) => {
        const first = o[0];
        return first === undefined ? o : [...o.slice(1), first];
      });
      setFlying(null);
    }, 450);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(advance, 4000);
    return () => clearInterval(t);
  });

  return (
    <div
      className="bm-deck"
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => {
        if (startX.current !== null && Math.abs(e.clientX - startX.current) > 40) advance();
        startX.current = null;
      }}
    >
      {CARS.map((c, i) => {
        const pos = order.indexOf(i);
        return (
          <div
            key={c.name}
            data-pos={Math.min(pos, 3)}
            className={`bm-deck-card ${flying === i ? "is-flying" : ""}`}
            style={{ animationDelay: `${i * 90}ms` }}
            role={pos === 0 ? "button" : undefined}
            tabIndex={pos === 0 ? 0 : -1}
            aria-label={pos === 0 ? "Ver siguiente carro" : undefined}
            onKeyDown={(e) => {
              if (pos === 0 && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                advance();
              }
            }}
            onClick={() => pos === 0 && advance()}
          >
            <img
              src={c.img}
              alt={c.caption}
              className="h-full w-full object-cover"
              draggable={false}
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background/90 to-transparent p-4">
              <p className="text-sm font-semibold text-foreground-bright">{c.caption}</p>
            </div>
          </div>
        );
      })}
      <div className="bm-badge-keys absolute -bottom-6 -right-4 z-10 flex items-center gap-3 rounded-2xl px-4 py-3">
        <span className="bm-key-jingle grid h-9 w-9 place-items-center rounded-full">
          <KeyRound className="h-4 w-4" />
        </span>
        <div className="text-left">
          <p className="text-sm font-bold text-foreground-bright">Entregado</p>
          <p className="text-xs text-muted-foreground">Cliente feliz · Colombia</p>
        </div>
      </div>
    </div>
  );
}
