// Pestañas EQUIPO y ASISTENTE IA

const AgentCard = ({ a, onCta }) => {
  const deadColor = a.dead > 40 ? "var(--red)" : a.dead > 20 ? "var(--amber)" : "var(--green)";
  return (
    <div className="agent-card">
      <div className="agent-head">
        <div className="agent-avatar" style={{background: `linear-gradient(135deg, ${a.avatar} 0%, ${a.avatar}99 100%)`}}>
          {a.initials}
        </div>
        <div style={{flex: 1}}>
          <div className="agent-name">{a.name}</div>
          <div className="agent-office">{a.office}</div>
        </div>
        <div className={`agent-level level-${a.level}`}>{a.level}</div>
      </div>

      <div className="label-lg" style={{marginBottom: 6}}>Multiplicador ROI</div>
      <div className="agent-hero">
        <div className="agent-roi" style={{
          color: a.roi >= 3 ? "var(--percent-blue)" : a.roi >= 1 ? "var(--ink)" : "var(--red)"
        }}>{a.roi.toFixed(1)}</div>
        <div className="agent-roi-unit">× coste</div>
      </div>

      <div className="label-lg" style={{marginBottom: 4}}>% Cartera en stock muerto</div>
      <div className="flex between center" style={{marginTop: 8}}>
        <div className="mono" style={{fontSize: 14, color: deadColor, fontWeight: 500}}>{a.dead}%</div>
        <div className="mono text-muted" style={{fontSize: 10}}>OBJETIVO &lt; 20%</div>
      </div>
      <div className="agent-dead-bar">
        <div className="agent-dead-fill" style={{width: `${Math.min(a.dead, 100)}%`, background: deadColor, boxShadow: `0 0 10px ${deadColor}88`}}></div>
      </div>

      <div className="agent-stats">
        <div className="agent-stat">
          <div className="label">Días a 1ª visita</div>
          <div className="val">{a.daysToVisit.toFixed(1)}d</div>
        </div>
        <div className="agent-stat">
          <div className="label">Captación → venta</div>
          <div className="val">{(a.captureToSale * 100).toFixed(0)}%</div>
        </div>
        <div className="agent-stat">
          <div className="label">Rendimiento</div>
          <div className="val" style={{textTransform: "capitalize", color: a.level === "alto" ? "var(--green)" : a.level === "medio" ? "var(--amber)" : "var(--red)"}}>
            {a.level}
          </div>
        </div>
      </div>

      <div style={{marginTop: 22, display: "flex", justifyContent: "flex-end"}}>
        {a.level === "bajo"
          ? <button className="cta" onClick={() => onCta("CORREGIR AGENTE", a.name)}>CORREGIR AGENTE</button>
          : <button className="cta-ghost">Ver ficha</button>
        }
      </div>
    </div>
  );
};

const TabEquipo = ({ onCta }) => {
  const d = SophiaData;
  return (
    <div className="stack" style={{gap: 32}}>
      <div className="sec-head">
        <div>
          <div className="sec-title">Equipo</div>
          <div className="text-muted" style={{fontSize: 12, marginTop: 4}}>
            {d.agents.length} agentes · ranking automático por Sophia
          </div>
        </div>
        <div className="filter-bar">
          <span className="chip active">Todos</span>
          <span className="chip">Altea</span>
          <span className="chip">Calpe</span>
          <span className="chip">Benidorm</span>
        </div>
      </div>
      <div className="grid grid-2" style={{gap: 22}}>
        {d.agents.map(a => <AgentCard key={a.name} a={a} onCta={onCta} />)}
      </div>
    </div>
  );
};

const TabAI = ({ onPrompt }) => {
  const d = SophiaData;
  return (
    <div className="ai-grid">
      <div className="ai-main">
        <div className="ai-msgs">
          <div className="sophia-context-pill" style={{fontSize: 10}}>SOPHIA · ASISTENTE EJECUTIVO</div>
          <div className="sophia-msg" style={{maxWidth: "80%", fontSize: 14}}>
            Buenos días, Joaquín. Veo 3 prioridades críticas hoy: la villa <strong>ALT-0667</strong> requiere bajada de precio urgente,
            la oferta en <strong>CAL-0088</strong> vence en 48h, y Andrea V. necesita corrección. ¿Por dónde empezamos?
          </div>
          <div className="sophia-quick" style={{marginLeft: 0}}>
            <button className="sophia-quick-btn" onClick={() => onPrompt("BAJAR PRECIO", "ALT-0667")}>Ver ALT-0667</button>
            <button className="sophia-quick-btn" onClick={() => onPrompt("PRIORIZAR CIERRE", "CAL-0088")}>Oferta CAL-0088</button>
            <button className="sophia-quick-btn" onClick={() => onPrompt("CORREGIR AGENTE", "Andrea V.")}>Plan Andrea V.</button>
          </div>
        </div>
        <div className="ai-input-wrap">
          <span style={{color: "var(--percent-blue)"}}>{SophiaIcons.sparkle}</span>
          <input className="ai-input" placeholder="Pregunta a Sophia…" onKeyDown={e => { if (e.key === "Enter" && e.target.value.trim()) { onPrompt("CONSULTA LIBRE", e.target.value); e.target.value = ""; } }} />
          <button className="sophia-send" onClick={() => onPrompt("CONSULTA LIBRE", null)}>{SophiaIcons.send}</button>
        </div>
      </div>

      <div>
        <div className="label-lg prompts-title">Prompts sugeridos</div>
        <div className="stack" style={{gap: 8}}>
          {d.suggestedPrompts.map(p => (
            <div key={p} className="prompt-pill" onClick={() => onPrompt("PROMPT", p)}>{p}</div>
          ))}
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { TabEquipo, TabAI });
