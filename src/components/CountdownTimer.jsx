import { useState, useEffect } from "react";

function getTimeLeft(targetDate) {
  const diff = targetDate - Date.now();
  if (diff <= 0) return { h: 0, m: 0, s: 0 };
  return {
    h: Math.floor(diff / 3600000) % 24,
    m: Math.floor(diff / 60000) % 60,
    s: Math.floor(diff / 1000) % 60,
  };
}

export default function CountdownTimer({ label = "Sale ends in" }) {
  const [target] = useState(() => {
    const t = new Date();
    t.setHours(t.getHours() + 6);
    return t;
  });

  const [time, setTime] = useState(() => getTimeLeft(target));

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium text-gray-600">{label}:</span>
      <div className="flex items-center gap-1.5">
        {[
          { v: pad(time.h), l: "hrs" },
          { v: pad(time.m), l: "min" },
          { v: pad(time.s), l: "sec" },
        ].map(({ v, l }, i) => (
          <div key={l} className="flex items-center gap-1.5">
            <div className="bg-black text-white text-sm font-mono font-bold px-2.5 py-1.5 rounded-lg min-w-[2.5rem] text-center">
              {v}
            </div>
            <span className="text-xs text-gray-400">{l}</span>
            {i < 2 && <span className="text-gray-400 font-bold">:</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
