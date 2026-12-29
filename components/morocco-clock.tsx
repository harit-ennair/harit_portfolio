"use client";

import { useSyncExternalStore } from "react";
import { useContent } from "@/components/content-provider";

// Morocco has used GMT all year since 20 September 2026. Older browsers still place
// Africa/Casablanca at GMT+1, so UTC is used directly.
const format = new Intl.DateTimeFormat("en-GB", {
  timeZone: "UTC", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 1000);
  return () => clearInterval(timer);
}

/** Local time in Morocco. The static page has no time, so the hands appear in the browser. */
export function MoroccoClock() {
  const { ui } = useContent();
  const time = useSyncExternalStore(subscribe, () => format.format(new Date()), () => "");
  const [hours, minutes] = time.split(":").map(Number);

  return (
    <div className="closing-clock">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeWidth="1.5" />
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1="100" y1="10" x2="100" y2={i % 3 === 0 ? 24 : 16} stroke="currentColor" strokeWidth="2" transform={`rotate(${i * 30} 100 100)`} />
        ))}
        {time && (
          <>
            <line x1="100" y1="100" x2="100" y2="52" stroke="currentColor" strokeWidth="6" className="clock-hand" style={{ transform: `rotate(${(hours % 12) * 30 + minutes / 2}deg)` }} />
            <line x1="100" y1="100" x2="100" y2="28" stroke="#ff4b16" strokeWidth="4" className="clock-hand" style={{ transform: `rotate(${minutes * 6}deg)` }} />
          </>
        )}
        <circle cx="100" cy="100" r="6" fill="#ff4b16" />
      </svg>
      <p><span>{ui.contact.clock}</span><strong>{time || "--:--"}</strong></p>
    </div>
  );
}
