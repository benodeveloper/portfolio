/** Hand-built illustrations for the architecture look: clouds, a drafting protractor and cut-out towers. */

type CloudSpec = { top: string; width: number; dur: number; delay: number; opacity?: number };

function CloudShape({ width, opacity = 1 }: { width: number; opacity?: number }) {
  return (
    <svg viewBox="0 0 220 90" width={width} style={{ opacity }} aria-hidden="true">
      <defs>
        <linearGradient id="cloud-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.65" stopColor="#f4f1ec" />
          <stop offset="1" stopColor="#cfc6bb" />
        </linearGradient>
      </defs>
      <path
        fill="url(#cloud-shade)"
        d="M30 78c-16 0-26-9-26-21s11-21 25-20c3-15 17-25 33-22 7-13 22-20 37-16 13 3 22 12 25 24 6-5 15-7 23-5 14 3 22 15 20 28 13 1 22 10 22 20 0 9-8 12-17 12z"
      />
      <path fill="#ffffff" opacity="0.7" d="M64 34c4-9 14-14 25-12-9 2-17 7-21 15z" />
    </svg>
  );
}

/** Clouds drifting across their box. Place the box where the sky is clear of text; layer boxes to pass behind or in front. */
export function Clouds({ clouds, className = "" }: { clouds: CloudSpec[]; className?: string }) {
  return (
    // a size container, so the clouds cross only the area they are given (see @keyframes drift)
    <div className={`pointer-events-none absolute inset-0 overflow-hidden [container-type:size] ${className}`} aria-hidden="true">
      {clouds.map((c, i) => (
        <div
          key={i}
          className="cloud"
          style={{ top: c.top, left: 0, ["--dur" as string]: `${c.dur}s`, ["--delay" as string]: `${c.delay}s` }}
        >
          <div className="bob" style={{ animationDelay: `${i * -1.7}s` }}>
            <CloudShape width={c.width} opacity={c.opacity} />
          </div>
        </div>
      ))}
    </div>
  );
}

/** A drafting protractor: a full dial with degree ticks. Turns slowly with .spin-slow. */
export function Protractor({ size = 320, className = "" }: { size?: number; className?: string }) {
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5);
  return (
    <svg viewBox="-160 -160 320 320" width={size} height={size} className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <circle r="155" />
        <circle r="120" opacity="0.6" />
        <circle r="62" opacity="0.5" />
        <circle r="4" />
        {ticks.map((d) => {
          const long = d % 30 === 0;
          const a = (d * Math.PI) / 180;
          const r1 = long ? 132 : d % 10 === 0 ? 142 : 147;
          return <line key={d} x1={Math.cos(a) * r1} y1={Math.sin(a) * r1} x2={Math.cos(a) * 155} y2={Math.sin(a) * 155} />;
        })}
        {[0, 30, 60, 90, 120, 150].map((d) => {
          const a = (d * Math.PI) / 180;
          return <line key={`s${d}`} x1={-Math.cos(a) * 120} y1={-Math.sin(a) * 120} x2={Math.cos(a) * 120} y2={Math.sin(a) * 120} opacity="0.35" />;
        })}
      </g>
      <g fill="currentColor" fontSize="10" fontFamily="ui-sans-serif, system-ui" textAnchor="middle" dominantBaseline="middle">
        {ticks
          .filter((d) => d % 30 === 0)
          .map((d) => {
            const a = (d * Math.PI) / 180;
            return (
              <text key={d} x={Math.cos(a) * 108} y={Math.sin(a) * 108}>
                {d}
              </text>
            );
          })}
      </g>
    </svg>
  );
}

type TowerKind = "slab" | "stack" | "stepped" | "house";

/** A cut-out building, drawn flat like a collage piece. Windows are generated, so each kind is distinct. */
export function TowerArt({
  kind = "slab",
  stone = "#c4623a",
  glass = "#9fcfe0",
  className = "",
}: {
  kind?: TowerKind;
  stone?: string;
  glass?: string;
  className?: string;
}) {
  const shade = "rgba(36,21,14,0.22)";
  const windows = (x: number, y: number, w: number, h: number, cols: number, rows: number, key: string) => {
    const out = [];
    const cw = w / cols;
    const rh = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        out.push(
          <rect
            key={`${key}-${r}-${c}`}
            x={x + c * cw + cw * 0.18}
            y={y + r * rh + rh * 0.2}
            width={cw * 0.64}
            height={rh * 0.58}
            fill={(r * 7 + c * 3) % 5 === 0 ? "#ffd58a" : glass}
            stroke="#f7efe2"
            strokeWidth="1.2"
          />,
        );
      }
    }
    return out;
  };

  if (kind === "house") {
    return (
      <svg viewBox="0 0 200 170" className={className} aria-hidden="true">
        <path d="M20 80 L100 22 L180 80 Z" fill="#9b3f1f" />
        <path d="M100 22 L180 80 L160 80 L100 38 Z" fill={shade} />
        <rect x="36" y="78" width="128" height="88" fill={stone} />
        <rect x="128" y="78" width="36" height="88" fill={shade} />
        {windows(46, 92, 70, 40, 2, 1, "h")}
        <rect x="84" y="128" width="24" height="38" fill="#24150e" />
        <rect x="132" y="40" width="14" height="30" fill="#7a2f17" />
      </svg>
    );
  }

  if (kind === "stack") {
    const blocks = [
      { x: 52, y: 126, w: 96, h: 54 },
      { x: 66, y: 72, w: 92, h: 54 },
      { x: 46, y: 18, w: 94, h: 54 },
    ];
    return (
      <svg viewBox="0 0 200 180" className={className} aria-hidden="true">
        {blocks.map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={stone} />
            <rect x={b.x + b.w - 22} y={b.y} width="22" height={b.h} fill={shade} />
            <rect x={b.x - 3} y={b.y - 3} width={b.w + 6} height="5" fill="#f7efe2" />
            {windows(b.x + 4, b.y + 8, b.w - 30, b.h - 12, 3, 2, `s${i}`)}
          </g>
        ))}
      </svg>
    );
  }

  if (kind === "stepped") {
    return (
      <svg viewBox="0 0 200 240" className={className} aria-hidden="true">
        <rect x="88" y="6" width="6" height="26" fill="#24150e" />
        <rect x="70" y="30" width="60" height="50" fill={stone} />
        <rect x="56" y="78" width="88" height="70" fill={stone} />
        <rect x="40" y="146" width="120" height="94" fill={stone} />
        <rect x="112" y="30" width="18" height="50" fill={shade} />
        <rect x="120" y="78" width="24" height="70" fill={shade} />
        <rect x="130" y="146" width="30" height="94" fill={shade} />
        {windows(74, 36, 36, 40, 2, 2, "a")}
        {windows(60, 84, 58, 60, 3, 3, "b")}
        {windows(44, 152, 84, 84, 4, 4, "c")}
      </svg>
    );
  }

  // slab: a tall tower with balconies
  return (
    <svg viewBox="0 0 160 260" className={className} aria-hidden="true">
      <rect x="34" y="10" width="92" height="250" fill={stone} />
      <rect x="100" y="10" width="26" height="250" fill={shade} />
      <rect x="30" y="6" width="100" height="6" fill="#f7efe2" />
      {windows(38, 18, 60, 236, 3, 10, "t")}
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x="100" y={34 + i * 23.6} width="34" height="3" fill="#24150e" opacity="0.65" />
      ))}
    </svg>
  );
}
