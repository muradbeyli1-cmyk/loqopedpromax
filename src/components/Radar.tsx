"use client";

import { motion, useReducedMotion } from "framer-motion";

interface Props {
  values: number[];
  labels: string[];
  colors: string[];
}

export default function Radar({ values, labels, colors }: Props) {
  const reduce = useReducedMotion();
  const n = values.length;
  const cx = 210;
  const cy = 198;
  const R = 122;

  const pt = (i: number, r: number): [number, number] => {
    const a = ((-90 + (360 / n) * i) * Math.PI) / 180;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  };

  const ring = (f: number) =>
    Array.from({ length: n }, (_, i) => pt(i, R * f).map((v) => v.toFixed(1)).join(",")).join(" ");

  const verts = values.map((v, i) => pt(i, R * Math.max(0.05, Math.min(100, v) / 100)));
  const line = verts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" L ");
  const d = `M ${line} Z`;

  const ticks = [0.25, 0.5, 0.75, 1];

  return (
    <svg viewBox="0 0 420 400" className="w-full" role="img" aria-label="Domainlər üzrə radar diaqramı">
      {/* ox halqaları */}
      {ticks.map((f) => (
        <polygon
          key={f}
          points={ring(f)}
          fill="none"
          stroke="#D6CCBB"
          strokeWidth={f === 1 ? 1.4 : 1}
          strokeDasharray={f === 1 ? "none" : "3 4"}
        />
      ))}

      {/* radius oxları */}
      {Array.from({ length: n }, (_, i) => {
        const [x, y] = pt(i, R);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#D6CCBB" strokeWidth="1" />;
      })}

      {/* dəyər poliqonu */}
      <motion.path
        d={d}
        fill="#D9482B"
        fillOpacity={0.16}
        initial={reduce ? false : { opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
        transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d={d}
        fill="none"
        stroke="#D9482B"
        strokeWidth="2.5"
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
      />

      {/* nöqtələr */}
      {verts.map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r="5"
          fill="#F1ECE1"
          stroke={colors[i] ?? "#16140F"}
          strokeWidth="3"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 + i * 0.06, duration: 0.3 }}
        />
      ))}

      {/* etiketlər */}
      {values.map((v, i) => {
        const [x, y] = pt(i, R + 34);
        const cos = Math.cos(((-90 + (360 / n) * i) * Math.PI) / 180);
        const anchor = Math.abs(cos) < 0.2 ? "middle" : cos > 0 ? "start" : "end";
        return (
          <g key={i}>
            <text
              x={x}
              y={y - 4}
              textAnchor={anchor}
              className="font-mono"
              fontSize="10.5"
              letterSpacing="1.4"
              fill="#6B6357"
            >
              {labels[i].toUpperCase()}
            </text>
            <text
              x={x}
              y={y + 14}
              textAnchor={anchor}
              className="font-display"
              fontSize="20"
              fontWeight="800"
              fill="#16140F"
            >
              %{v}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
