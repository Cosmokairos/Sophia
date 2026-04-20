// Pestaña HOY — cockpit premium

const HeroSkyline = () => (
  <svg className="hero-skyline" viewBox="0 0 1400 260" preserveAspectRatio="xMidYMax slice">
    <defs>
      <linearGradient id="skyFade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff" stopOpacity="0"/>
        <stop offset="100%" stopColor="#fff" stopOpacity=".14"/>
      </linearGradient>
      <pattern id="heroWin" width="10" height="14" patternUnits="userSpaceOnUse">
        <rect x="2" y="2" width="3" height="2" fill="#fff" opacity=".22"/>
      </pattern>
    </defs>
    <g fill="url(#skyFade)">
      <rect x="0"    y="120" width="60"  height="140"/>
      <rect x="70"   y="160" width="50"  height="100"/>
      <rect x="130"  y="80"  width="70"  height="180"/>
      <rect x="210"  y="140" width="55"  height="120"/>
      <rect x="275"  y="40"  width="48"  height="220"/>
      <rect x="335"  y="100" width="65"  height="160"/>
      <rect x="410"  y="60"  width="52"  height="200"/>
      <rect x="470"  y="130" width="70"  height="130"/>
      <rect x="550"  y="90"  width="55"  height="170"/>
      <rect x="615"  y="50"  width="45"  height="210"/>
      <rect x="670"  y="110" width="60"  height="150"/>
      <rect x="740"  y="70"  width="50"  height="190"/>
      <rect x="800"  y="140" width="65"  height="120"/>
      <rect x="875"  y="90"  width="55"  height="170"/>
      <rect x="940"  y="30"  width="48"  height="230"/>
      <rect x="1000" y="110" width="60"  height="150"/>
      <rect x="1070" y="150" width="50"  height="110"/>
      <rect x="1130" y="70"  width="70"  height="190"/>
      <rect x="1210" y="120" width="55"  height="140"/>
      <rect x="1275" y="90"  width="50"  height="170"/>
      <rect x="1335" y="140" width="65"  height="120"/>
    </g>
    <g fill="url(#heroWin)" opacity=".55">
      <rect x="0"    y="120" width="60"  height="140"/>
      <rect x="70"   y="160" width="50"  height="100"/>
      <rect x="130"  y="80"  width="70"  height="180"/>
      <rect x="210"  y="140" width="55"  height="120"/>
      <rect x="275"  y="40"  width="48"  height="220"/>
      <rect x="335"  y="100" width="65"  height="160"/>
      <rect x="410"  y="60"  width="52"  height="200"/>
      <rect x="470"  y="130" width="70"  height="130"/>
      <rect x="550"  y="90"  width="55"  height="170"/>
      <rect x="615"  y="50"  width="45"  height="210"/>
      <rect x="670"  y="110" width="60"  height="150"/>
      <rect x="740"  y="70"  width="50"  height="190"/>
      <rect x="800"  y="140" width="65"  height="120"/>
      <rect x="875"  y="90"  width="55"  height="170"/>
      <rect x="940"  y="30"  width="48"  height="230"/>
      <rect x="1000" y="110" width="60"  height="150"/>
      <rect x="1070" y="150" width="50"  height="110"/>
      <rect x="1130" y="70"  width="70"  height="190"/>
      <rect x="1210" y="120" width="55"  height="140"/>
      <rect x="1275" y="90"  width="50"  height="170"/>
      <rect x="1335" y="140" width="65"  height="120"/>
    </g>
  </svg>
);

// Mini visualizations for hero stats
const HeroSparkline = ({ data, color = "#fff", height = 28 }) => {
  const w = 110, h = height;
  const max = Math.max(...data), min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => [
    (i / (data.length - 1)) * w,
    h - ((v - min) / range) * (h - 4) - 2
  ]);
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const area = `${path} L${w},${h} L0,${h} Z`;
  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" style={{display:"block"}}>
      <path d={area} fill={color} opacity=".16"/>
      <path d={path} stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity=".9"/>
      <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]} r="2.5" fill={color}/>
    </svg>
  );
};

const HeroDonut = ({ pct, color = "#FFD36E", size = 56 }) => {
  const r = (size - 6) / 2;
  const c = 2 * Math.PI * r;
  const off = c - (pct / 100) * c;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size/2} cy={size/2} r={r} stroke="rgba(255,255,255,.18)" strokeWidth="4" fill="none"/>
      <circle cx={size/2} cy={size/2} r={r} stroke={color} strokeWidth="4" fill="none"
        strokeDasharray={c} strokeDashoffset={off} strokeLinecap="round"
        transform={`rotate(-90 ${size/2} ${size/2})`}/>
    </svg>
  );
};

const HeroBars = ({ data, color = "#fff" }) => {
  const max = Math.max(...data);
  return (
    <div style={{display:"flex", alignItems:"flex-end", gap: 3, height: 28}}>
      {data.map((v, i) => (
        <div key={i} style={{
          flex: 1,
          height: `${(v/max)*100}%`,
          background: i === data.length-1 ? color : `${color}66`,
          borderRadius: 1.5,
          minHeight: 3
        }}/>
      ))}
    </div>
  );
};

const Hero = ({ onCta, setTab }) => {
  const p = SophiaData.pulse;
  return (
    <div className="hero">
      <HeroSkyline />
      <div className="hero-grain"></div>
      <div className="hero-u">ú</div>

      <div className="hero-inner">
        <div className="hero-left">
          <div className="hero-eyebrow">
            <span className="hero-live-dot"></span>
            Pulso · Lunes 20 Abril · 09:42
          </div>
          <h1 className="hero-title">
            Buenos días, Joaquín. Hoy hay <span className="n-mark">7</span> decisiones que solo tú puedes tomar.
          </h1>
          <div className="hero-sub">
            Sophia ha revisado 187 inmuebles, 14 ofertas activas y 4 agentes. Tres movimientos concentran el 80% del impacto del día.
          </div>

          <div className="hero-actions">
            <button className="hero-cta primary" onClick={() => {
              document.querySelector('[data-section="acciones"]')?.scrollIntoView({behavior: "smooth", block: "start"});
            }}>Revisar acciones del día →</button>
            <button className="hero-cta ghost" onClick={() => onCta && onCta("BRIEF EJECUTIVO", null)}>Abrir asistente Sophia</button>
            <div className="hero-bullet-info">Actualizado hace 3 min</div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-stat stat-revenue">
            <div className="hero-stat-top">
              <div className="hero-stat-label">Facturación mes</div>
              <div className="hero-stat-chip up">▲ {p.revenueDelta}%</div>
            </div>
            <div className="hero-stat-value">
              {(p.revenue/1000).toFixed(0)}<span className="unit">k€</span>
            </div>
            <div className="hero-stat-viz">
              <HeroSparkline data={[120, 135, 128, 150, 142, 165, 158, 180, 187]} color="#FFD36E"/>
            </div>
            <div className="hero-stat-foot">
              <span>vs {Math.round(p.revenue/(1+p.revenueDelta/100)/1000)}k€ mes anterior</span>
              <span className="hero-stat-foot-accent">+{Math.round(p.revenue - p.revenue/(1+p.revenueDelta/100))/1000}k€</span>
            </div>
          </div>

          <div className="hero-stat stat-dead">
            <div className="hero-stat-top">
              <div className="hero-stat-label">Inmuebles muertos</div>
              <div className="hero-stat-chip down">▼ 6</div>
            </div>
            <div className="hero-stat-row">
              <div className="hero-stat-value small">{p.dead}<span className="unit-pct">/187</span></div>
              <HeroDonut pct={(p.dead/187)*100} color="#FF8A8A"/>
            </div>
            <div className="hero-stat-foot">
              <span>{((p.dead/187)*100).toFixed(0)}% de la cartera</span>
              <span className="hero-stat-foot-accent">-4.6% sem.</span>
            </div>
          </div>

          <div className="hero-stat stat-offers">
            <div className="hero-stat-top">
              <div className="hero-stat-label">Ofertas activas</div>
              <div className="hero-stat-chip up">▲ 3</div>
            </div>
            <div className="hero-stat-row">
              <div className="hero-stat-value small">14</div>
              <HeroBars data={[8, 11, 9, 12, 10, 13, 14]} color="#8FE3FF"/>
            </div>
            <div className="hero-stat-foot">
              <span>2 vencen en 48h</span>
              <span className="hero-stat-foot-accent">1.2M€ vol.</span>
            </div>
          </div>

          <div className="hero-stat stat-closes">
            <div className="hero-stat-top">
              <div className="hero-stat-label">Cierres 7 días</div>
              <div className="hero-stat-chip up">▲ 2</div>
            </div>
            <div className="hero-stat-row">
              <div className="hero-stat-value small">6</div>
              <div className="hero-close-pips">
                {[1,1,1,1,1,1,0,0].map((v, i) => (
                  <div key={i} className={`pip ${v ? "on" : ""}`}/>
                ))}
              </div>
            </div>
            <div className="hero-stat-foot">
              <span>456k€ comisión est.</span>
              <span className="hero-stat-foot-accent">75% obj.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ActionRow = ({ a, onCta, idx }) => {
  const iconLetter = { red: "!", amber: "△", neutral: "•" }[a.severity] || "•";
  return (
    <div className="action-row">
      <div className={`action-icon ${a.severity}`}>{String(idx).padStart(2,"0")}</div>
      <div className="action-content">
        <div className="action-meta">
          <span className="action-tag">{a.kind}</span>
          <span className="action-ref">{a.id}</span>
          <span className="text-muted" style={{fontSize:11}}>·</span>
          <span className="action-ref">{a.type}</span>
        </div>
        <div className="action-headline">{a.headline}</div>
        <div className="action-problem">{a.problem}</div>
      </div>
      <button className="cta" onClick={() => onCta(a.cta, a.id)}>
        {a.cta} {SophiaIcons.chevronRight}
      </button>
    </div>
  );
};

const MiniKPI = ({ k, icon, accent }) => {
  const deltaClass = k.trend === "down-good" || k.trend === "up" ? "delta-up" : "delta-down";
  const arrow = k.trend === "down-good" ? "▼" : "▲";
  return (
    <div className={`kpi-card ${accent ? "accent" : ""}`}>
      <div className="kpi-head">
        <div className="kpi-label label">{k.label}</div>
        <div className="kpi-icon">{icon}</div>
      </div>
      <div className="kpi-value">{k.value}</div>
      <div className="kpi-footer">
        <span className={deltaClass}>{arrow} {k.delta}</span>
        <span className="kpi-scale">hoy</span>
      </div>
      <Sparkline data={Array.from({length: 12}, (_, i) => 4 + Math.sin(i * .7 + (k.label.length % 3)) * 1.5 + i * 0.35)} color={accent ? "#0071CE" : "#94A3B8"} />
    </div>
  );
};

const TabHoy = ({ onCta }) => {
  const d = SophiaData;
  const [filter, setFilter] = React.useState("todas");
  const kpiIcons = [SophiaIcons.user, SophiaIcons.key, SophiaIcons.trend, SophiaIcons.building];
  const visibleActions = filter === "criticas"
    ? d.actions.filter(a => a.severity === "red")
    : filter === "oportunidades"
    ? d.actions.filter(a => a.severity !== "red")
    : d.actions;
  return (
    <div className="stack" style={{gap: 40}}>
      <Hero onCta={onCta} />

      <div className="grid grid-4">
        {d.miniKpis.map((k, i) => <MiniKPI key={i} k={k} icon={kpiIcons[i]} accent={i === 2} />)}
      </div>

      <div data-section="acciones">
        <div className="sec-head">
          <div>
            <div className="sec-title">Acciones del día</div>
            <div className="sec-sub-muted">
              {d.actions.length} decisiones ordenadas por impacto · revisadas por Sophia hace 8 min
            </div>
          </div>
          <div className="filter-bar">
            <span className={`chip ${filter==="todas"?"active":""}`} onClick={()=>setFilter("todas")}>Todas</span>
            <span className={`chip ${filter==="criticas"?"active":""}`} onClick={()=>setFilter("criticas")}>Críticas</span>
            <span className={`chip ${filter==="oportunidades"?"active":""}`} onClick={()=>setFilter("oportunidades")}>Oportunidades</span>
            <button className="btn btn-ghost" style={{marginLeft: 8}} onClick={()=>onCta("VER HISTÓRICO", null)}>Histórico</button>
          </div>
        </div>
        <div className="card actions-card" style={{padding: 0}}>
          {visibleActions.length === 0
            ? <div style={{padding: 40, textAlign: "center", color: "var(--muted)"}}>Sin acciones en este filtro.</div>
            : visibleActions.map((a, i) => <ActionRow key={a.id} a={a} onCta={onCta} idx={i+1} />)}
        </div>
      </div>

      <div>
        <div className="sec-head">
          <div>
            <div className="sec-title">Cierres inminentes</div>
            <div className="sec-sub-muted">
              Probabilidad &gt; 80% · próximos 7 días
            </div>
          </div>
          <div style={{textAlign: "right"}}>
            <div className="label">Comisión agregada</div>
            <div className="display text-blue" style={{fontSize: 24, marginTop: 4}}>
              {(d.imminentClosings.reduce((s,c)=>s+c.commission,0)).toLocaleString("es-ES")} €
            </div>
          </div>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Referencia</th>
                <th>Agente</th>
                <th className="num">Precio</th>
                <th className="num">Prob.</th>
                <th className="num">Comisión</th>
                <th className="num">ETA</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {d.imminentClosings.map(c => (
                <tr key={c.ref}>
                  <td>
                    <div className="mono" style={{fontWeight: 600}}>{c.ref}</div>
                    <div className="text-muted" style={{fontSize: 11, marginTop: 2}}>{c.type}</div>
                  </td>
                  <td style={{fontWeight: 500}}>{c.agent}</td>
                  <td className="num">{c.price.toLocaleString("es-ES")} €</td>
                  <td className="num"><span className="value-pill green">{c.prob}%</span></td>
                  <td className="num"><span className="value-pill blue">{c.commission.toLocaleString("es-ES")} €</span></td>
                  <td className="num text-muted">{c.eta}</td>
                  <td style={{textAlign: "right"}}>
                    <button className="cta" onClick={() => onCta("PRIORIZAR CIERRE", c.ref)}>PRIORIZAR</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { TabHoy });
