// Pestaña CARTERA — semáforo A/B/C

const Bucket = ({ cls, data, active, onClick }) => (
  <div className={`bucket ${cls} ${active ? "active" : ""}`} onClick={onClick}>
    <div className="bucket-head">
      <div className="bucket-label">
        <span className={`dot dot-${cls}`}></span>
        {data.label}
      </div>
      <div className="bucket-pct">{data.pct}%</div>
    </div>
    <div className="bucket-count" style={{color: cls === "red" ? "var(--red)" : cls === "amber" ? "var(--amber)" : "var(--green)"}}>
      {data.count}
    </div>
    <div className="bucket-desc">{data.desc}</div>
  </div>
);

const TabCartera = ({ onCta }) => {
  const d = SophiaData;
  const [filter, setFilter] = React.useState(null);
  const rows = filter ? d.portfolio.filter(p => p.class === filter) : d.portfolio;
  const total = d.portfolioBuckets.red.count + d.portfolioBuckets.amber.count + d.portfolioBuckets.green.count;

  return (
    <div className="stack" style={{gap: 36}}>
      <div>
        <div className="sec-head">
          <div>
            <div className="sec-title">Cartera</div>
            <div className="text-muted" style={{fontSize: 12, marginTop: 4}}>
              {total} inmuebles clasificados por Sophia · semáforo A/B/C
            </div>
          </div>
          <button className="cta" onClick={() => onCta("AUDITAR CARTERA", "Todas las oficinas")}>AUDITAR CARTERA</button>
        </div>

        <div className="grid grid-3">
          <Bucket cls="red"   data={d.portfolioBuckets.red}   active={filter === "red"}   onClick={() => setFilter(filter === "red" ? null : "red")} />
          <Bucket cls="amber" data={d.portfolioBuckets.amber} active={filter === "amber"} onClick={() => setFilter(filter === "amber" ? null : "amber")} />
          <Bucket cls="green" data={d.portfolioBuckets.green} active={filter === "green"} onClick={() => setFilter(filter === "green" ? null : "green")} />
        </div>
      </div>

      <div>
        <div className="sec-head">
          <div>
            <div className="sec-title">{filter ? `Inmuebles · ${d.portfolioBuckets[filter].label}` : "Inventario completo"}</div>
            <div className="text-muted" style={{fontSize: 12, marginTop: 4}}>
              {rows.length} resultados {filter && <span className="text-blue" style={{cursor:"pointer", fontWeight:600}} onClick={() => setFilter(null)}>· quitar filtro</span>}
            </div>
          </div>
          <div className="filter-bar">
            <span className="chip active">Ordenar por impacto</span>
            <span className="chip">Por días en cartera</span>
            <span className="chip">Por desviación</span>
          </div>
        </div>

        <div className="card" style={{padding: "6px 14px"}}>
          <table className="table">
            <thead>
              <tr>
                <th></th>
                <th>Ref.</th>
                <th>Tipo</th>
                <th>Agente</th>
                <th className="num">Precio</th>
                <th className="num">Desv. vs MDI</th>
                <th className="num">Visitas</th>
                <th className="num">Días</th>
                <th>Exclusiva</th>
                <th>Decisión sugerida</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(p => (
                <tr key={p.ref}>
                  <td style={{width: 24}}><span className={`dot dot-${p.class}`}></span></td>
                  <td className="mono" style={{fontWeight: 500}}>{p.ref}</td>
                  <td>
                    <div>{p.type}</div>
                    <div className="text-muted" style={{fontSize: 11}}>{p.office}</div>
                  </td>
                  <td className="text-muted">{p.agent}</td>
                  <td className="num">{p.price.toLocaleString("es-ES")} €</td>
                  <td className="num" style={{
                    color: p.deviation > 15 ? "var(--red)" : p.deviation > 5 ? "var(--amber)" : p.deviation < 0 ? "var(--green)" : "var(--text-muted)"
                  }}>
                    {p.deviation > 0 ? "+" : ""}{p.deviation}%
                  </td>
                  <td className="num" style={{color: p.visits === 0 ? "var(--red)" : "var(--text)"}}>{p.visits}</td>
                  <td className="num text-muted">{p.days}</td>
                  <td className="mono" style={{fontSize: 12, color: p.exclusive === "Vencida" || p.exclusive === "Hoy" ? "var(--red)" : "var(--text-muted)"}}>
                    {p.exclusive}
                  </td>
                  <td>
                    {p.decision !== "—"
                      ? <button className="cta" onClick={() => onCta(p.decision, p.ref)}>{p.decision}</button>
                      : <span className="text-dim">—</span>
                    }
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

Object.assign(window, { TabCartera });
