// Sparkline SVG para KPIs — minimal, abstracto, opacidad baja
const Sparkline = ({ data = [3,5,4,7,6,9,8,11,10,13], color = "#0071CE", height = 42 }) => {
  const w = 200, h = height;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * h * 0.9 - 2;
    return `${x},${y}`;
  }).join(" ");
  const area = `0,${h} ${pts} ${w},${h}`;
  const gid = `g-${Math.random().toString(36).slice(2,8)}`;
  return (
    <svg className="kpi-spark" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity=".8"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <polygon points={area} fill={`url(#${gid})`} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.2" />
    </svg>
  );
};

// Área chart — facturación vs hipotecas
const AreaChart = ({ series }) => {
  const W = 820, H = 240, PX = 50, PY = 24;
  const months = series.months;
  const maxAll = Math.max(...series.facturacion, ...series.hipotecas);
  const stepX = (W - PX * 2) / (months.length - 1);

  const pathFor = (vals) => {
    const pts = vals.map((v, i) => [PX + i * stepX, H - PY - (v / maxAll) * (H - PY * 2)]);
    return pts;
  };

  const toSmooth = (pts) => {
    if (!pts.length) return "";
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
      const cx = (x0 + x1) / 2;
      d += ` C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
    }
    return d;
  };

  const ptsFact = pathFor(series.facturacion);
  const ptsHip  = pathFor(series.hipotecas);
  const smoothFact = toSmooth(ptsFact);
  const smoothHip  = toSmooth(ptsHip);
  const areaFact = smoothFact + ` L ${ptsFact[ptsFact.length-1][0]} ${H - PY} L ${ptsFact[0][0]} ${H - PY} Z`;

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(p => ({
    y: H - PY - p * (H - PY * 2),
    label: Math.round(maxAll * p),
  }));

  return (
    <div className="chart-wrap" style={{ height: H }}>
      <svg className="chart-svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id="blue-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0071CE" stopOpacity=".25"/>
            <stop offset="100%" stopColor="#0071CE" stopOpacity="0"/>
          </linearGradient>
        </defs>
        {yTicks.map((t, i) => (
          <g key={i}>
            <line x1={PX} x2={W - PX} y1={t.y} y2={t.y} stroke="#E1E7EF" strokeDasharray="2 4"/>
            <text x={PX - 10} y={t.y + 4} fill="#64748B" fontSize="10" fontFamily="JetBrains Mono" textAnchor="end" fontWeight="500">{t.label}k</text>
          </g>
        ))}
        <path d={areaFact} fill="url(#blue-area)" />
        <path d={smoothFact} fill="none" stroke="#0071CE" strokeWidth="2.2" />
        <path d={smoothHip}  fill="none" stroke="#00B8D4" strokeWidth="1.8" strokeDasharray="5 4"/>

        {ptsFact.map((p, i) => (
          <circle key={`f${i}`} cx={p[0]} cy={p[1]} r="4" fill="#fff" stroke="#0071CE" strokeWidth="2"/>
        ))}
        {ptsHip.map((p, i) => (
          <circle key={`h${i}`} cx={p[0]} cy={p[1]} r="3" fill="#fff" stroke="#00B8D4" strokeWidth="1.5"/>
        ))}
        {months.map((m, i) => (
          <text key={m} x={PX + i * stepX} y={H - 4} fill="#64748B" fontSize="10"
            fontFamily="Inter" fontWeight="600" textAnchor="middle" letterSpacing="1.6">{m.toUpperCase()}</text>
        ))}
      </svg>
    </div>
  );
};

// Donut para buckets
const Donut = ({ segments, size = 120 }) => {
  const C = 2 * Math.PI * 45;
  let offset = 0;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120">
      <circle cx="60" cy="60" r="45" fill="none" stroke="#1e2430" strokeWidth="8"/>
      {segments.map((s, i) => {
        const len = (s.pct / 100) * C;
        const el = (
          <circle key={i}
            cx="60" cy="60" r="45" fill="none"
            stroke={s.color} strokeWidth="8"
            strokeDasharray={`${len} ${C - len}`}
            strokeDashoffset={-offset}
            transform="rotate(-90 60 60)"
            strokeLinecap="butt"/>
        );
        offset += len;
        return el;
      })}
    </svg>
  );
};

Object.assign(window, { Sparkline, AreaChart, Donut });

// Vertical bars chart (operaciones/mes)
const BarsChart = ({ data, labels, highlightLast = true, height = 170 }) => {
  const max = Math.max(...data);
  return (
    <div className="bars-chart" style={{height}}>
      <div className="bars-track">
        {data.map((v, i) => {
          const pct = (v / max) * 100;
          const isLast = i === data.length - 1;
          return (
            <div key={i} className="bar-col">
              <div className="bar-val mono">{v}</div>
              <div
                className={`bar-fill ${highlightLast && isLast ? "accent" : ""}`}
                style={{height: `${pct}%`}}
              />
              <div className="bar-lbl mono">{labels[i]}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Lead sources donut with center metric
const LeadsDonut = ({ segments, size = 180, centerLabel }) => {
  const r = 62, cx = size/2, cy = size/2;
  const C = 2 * Math.PI * r;
  const total = segments.reduce((s, x) => s + x.pct, 0);
  let offset = 0;
  return (
    <div style={{position: "relative", width: size, height: size}}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#F1F5F9" strokeWidth="18"/>
        {segments.map((s, i) => {
          const len = (s.pct / total) * C;
          const el = (
            <circle key={i}
              cx={cx} cy={cy} r={r} fill="none"
              stroke={s.color} strokeWidth="18"
              strokeDasharray={`${len} ${C - len}`}
              strokeDashoffset={-offset}
              transform={`rotate(-90 ${cx} ${cy})`}/>
          );
          offset += len;
          return el;
        })}
      </svg>
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        pointerEvents: "none"
      }}>
        <div style={{fontFamily:"var(--display)", fontWeight:800, fontSize: 26, color: "var(--ink)", letterSpacing: "-0.03em"}}>100%</div>
        <div style={{fontFamily:"var(--mono)", fontSize: 9, color: "var(--text-muted)", letterSpacing: "0.14em", fontWeight: 600}}>PIPELINE</div>
      </div>
    </div>
  );
};

Object.assign(window, { BarsChart, LeadsDonut });
