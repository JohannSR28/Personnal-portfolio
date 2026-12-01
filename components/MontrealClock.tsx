"use client";

import { useEffect, useState } from "react";

// Heure de Montréal, mise à jour chaque seconde (affichée dans la bande latérale de l'en-tête).
export function MontrealClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "America/Toronto",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="tabular-nums" suppressHydrationWarning>
      MTL {time ?? "--:--:--"}
    </span>
  );
}
