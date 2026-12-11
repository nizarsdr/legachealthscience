"use client";

import { useEffect, useState } from "react";

/** Tabular live clock for a given IANA time zone (HH:MM). */
export function Clock({ tz, className = "" }: { tz: string; className?: string }) {
  const [now, setNow] = useState<string>("--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: tz,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, [tz]);
  return (
    <time className={`t-mono tnum ${className}`} suppressHydrationWarning>
      {now}
    </time>
  );
}
