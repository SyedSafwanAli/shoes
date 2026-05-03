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

export default function CountdownTimer({ label = "Sale ends in", dark = true }) {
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

  const boxCls  = dark ? "bg-black text-white" : "bg-white text-black";
  const lblCls  = dark ? "text-gray-400" : "text-white/60";
  const colonCls = dark ? "text-gray-400" : "text-white/40";
  const headCls = dark ? "text-sm font-medium text-gray-600" : "text-sm font-medium text-white/70";

  return (
    <div className="flex items-center gap-3">
      {label && <span className={headCls}>{label}:</span>}
      <div className="flex items-center gap-1.5">
        {[
          { v: pad(time.h), l: "hrs" },
          { v: pad(time.m), l: "min" },
          { v: pad(time.s), l: "sec" },
        ].map(({ v, l }, i) => (
          <div key={l} className="flex items-center gap-1.5">
            <div className={`${boxCls} text-sm font-mono font-bold px-2.5 py-1.5 rounded-lg min-w-[2.5rem] text-center`}>
              {v}
            </div>
            <span className={`text-xs ${lblCls}`}>{l}</span>
            {i < 2 && <span className={`${colonCls} font-bold`}>:</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
