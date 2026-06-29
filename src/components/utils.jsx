// src/components/utils.jsx
// Shared helpers, badges, and chart primitives

import React from 'react';

// ─── Formatters ───────────────────────────────────────────────────────────────

export const fmt = v => `₹${(v / 100000).toFixed(1)}L`;
export const pct = (a, b) => Math.round((a / b) * 100);

// ─── Badges ───────────────────────────────────────────────────────────────────

export const healthBadge = h =>
  h === 'green'  ? <span className="badge badge-green">🟢 Green</span>   :
  h === 'yellow' ? <span className="badge badge-yellow">🟡 Yellow</span> :
                   <span className="badge badge-red">🔴 Red</span>;

export const statusBadge = s =>
  s === 'Active'    ? <span className="badge badge-green">Active</span>   :
  s === 'Planning'  ? <span className="badge badge-blue">Planning</span>  :
  s === 'Completed' ? <span className="badge badge-gray">Completed</span> :
                      <span className="badge badge-yellow">On Hold</span>;

export const riskBadge = l =>
  l === 'High'   ? <span className="badge badge-red">🔴 High</span>      :
  l === 'Medium' ? <span className="badge badge-yellow">🟡 Medium</span> :
                   <span className="badge badge-green">🟢 Low</span>;

// ─── ProgressRing ─────────────────────────────────────────────────────────────

export function ProgressRing({ pct: val, size = 48, stroke = 4, color = 'var(--accent)' }) {
  const r   = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (Math.min(val, 100) / 100) * circ;

  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--surface3)" strokeWidth={stroke} />
        <circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: size * 0.22, fontWeight: 700, color,
      }}>
        {val}%
      </div>
    </div>
  );
}

// ─── DonutChart ───────────────────────────────────────────────────────────────

export function DonutChart({ size = 120, stroke = 14, segments = [] }) {
  const r    = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  let offset = 0;

  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', flexShrink: 0 }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--surface3)" strokeWidth={stroke} />
      {segments.map((seg, i) => {
        const dash  = (seg.pct / 100) * circ;
        const space = circ - dash;
        const el = (
          <circle
            key={i}
            cx={size / 2} cy={size / 2} r={r}
            fill="none"
            stroke={seg.color}
            strokeWidth={stroke}
            strokeDasharray={`${dash} ${space}`}
            strokeDashoffset={-offset}
            strokeLinecap="butt"
          />
        );
        offset += dash;
        return el;
      })}
    </svg>
  );
}
