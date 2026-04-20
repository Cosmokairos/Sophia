// Pestaña NEGOCIO — capa financiera

const BizKPI = ({ k }) => (
  <div className={`kpi-card ${k.accent ? "accent" : ""}`}>
    <div className="kpi-label label">{k.label}</div>
    <div className="kpi-value">{k.value}</div>
    <div className={`kpi-delta delta-up`}>
      ▲ {k.delta}
    </div>
    <Sparkline
      data={Array.from({length: 12}, (_, i) => 4 + Math.sin(i / 2) * 2 + i * 0.4)}
      color={k.accent ? "#c8a96e" : "#4a9eff"}/>
  </div>
);

const TabNegocio = ({ onCta }) => {
  const d = SophiaData;
  return (
    <div className="stack" style={{gap: 40}}>
      {/* KPIs */}
      <div>
        <div className="sec-head">
          <div>
            <div className="sec-title">Negocio</div>
            <div className="text-muted" style={{fontSize: 12, marginTop: 4}}>
              Abril 2026 · datos actualizados hace 3 min
            </div>
          </div>
          <div className="filter-bar">
            <span className="chip">7d</span>
            <span className="chip active">30d</span>
            <span className="chip">Trimestre</span>
            <span className="chip">Año</span>
          </div>
        </div>
        <div className="grid grid-5">
          {d.businessKpis.map((k, i) => <BizKPI key={i} k={k} />)}
        </div>
      </div>

      {/* Chart + Origen leads */}
      <div className="grid" style={{gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)", gap: 20}}>
        <div className="card card-lg">
          <div className="sec-head" style={{marginBottom: 24}}>
            <div>
              <div className="sec-title">Facturación vs ingresos hipotecas</div>
              <div className="text-muted" style={{fontSize: 12, marginTop: 4}}>Últimos 7 meses · miles de €</div>
            </div>
            <div className="chart-legend" style={{margin: 0}}>
              <div className="legend-item"><span className="legend-swatch" style={{background:"#0071CE"}}></span>FACTURACIÓN</div>
              <div className="legend-item"><span className="legend-swatch" style={{background:"#00B8D4", borderStyle:"dashed"}}></span>INGRESOS HIPOTECAS</div>
            </div>
          </div>
          <AreaChart series={d.revenueSeries} />
        </div>

        <div className="card card-lg">
          <div style={{marginBottom: 20}}>
            <div className="sec-title" style={{fontSize: 16}}>Origen de leads</div>
            <div className="text-muted" style={{fontSize: 12, marginTop: 4}}>Distribución pipeline</div>
          </div>
          <div style={{display:"flex", justifyContent:"center", marginBottom: 20, position: "relative"}}>
            <LeadsDonut segments={d.leadSources} />
          </div>
          <div className="leads-legend">
            {d.leadSources.map(s => (
              <div className="leads-row" key={s.label}>
                <span className="leads-dot" style={{background: s.color}}></span>
                <span className="leads-label">{s.label}</span>
                <span className="leads-pct mono">{s.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Operaciones/mes + Pipeline activo + Ranking */}
      <div className="grid" style={{gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.1fr) minmax(0, 1.2fr)", gap: 20}}>
        <div className="card card-lg">
          <div style={{marginBottom: 18}}>
            <div className="sec-title" style={{fontSize: 16}}>Operaciones / mes</div>
            <div className="text-muted" style={{fontSize: 12, marginTop: 4}}>Cierres formalizados</div>
          </div>
          <BarsChart data={d.monthlyClosings.values} labels={d.monthlyClosings.months} />
        </div>

        <div className="card card-lg">
          <div style={{marginBottom: 18}}>
            <div className="sec-title" style={{fontSize: 16}}>Pipeline activo</div>
            <div className="text-muted" style={{fontSize: 12, marginTop: 4}}>5 oportunidades abiertas</div>
          </div>
          <div className="pipeline-list">
            {d.activePipeline.map(op => (
              <div className="pipeline-row" key={op.ref}>
                <div className="pipeline-ref">
                  <div className="pipeline-dot" style={{background: op.color}}></div>
                  <div>
                    <div className="pipeline-op mono">{op.ref}</div>
                    <div className="pipeline-inm mono">{op.inmueble}</div>
                  </div>
                </div>
                <div className="pipeline-meta">
                  <div className="pipeline-val mono">{op.value.toLocaleString("es-ES")} €</div>
                  <div className="pipeline-pct mono" style={{color: op.pct >= 80 ? "var(--green)" : op.pct >= 60 ? "var(--amber)" : "var(--text-muted)"}}>{op.pct}%</div>
                </div>
                <div className="pipeline-bar">
                  <div className="pipeline-bar-fill" style={{width: `${op.pct}%`, background: op.color}}/>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card card-lg">
          <div style={{marginBottom: 18}}>
            <div className="sec-title" style={{fontSize: 16}}>Ranking agentes</div>
            <div className="text-muted" style={{fontSize: 12, marginTop: 4}}>Comisiones mes · Abril</div>
          </div>
          <div className="ranking-list">
            {d.agentRanking.map((a, i) => {
              const max = d.agentRanking[0].comm;
              return (
                <div className="ranking-row" key={a.name}>
                  <div className="ranking-head">
                    {i === 0
                      ? <span className="ranking-trophy">🏆</span>
                      : <span className="ranking-pos mono">{String(i+1).padStart(2,"0")}</span>
                    }
                    <div className="ranking-name">{a.name}</div>
                    <div className="ranking-stats mono">
                      <span className="ranking-comm">{a.comm.toLocaleString("es-ES")} €</span>
                      <span className="ranking-ops">{a.ops}op</span>
                    </div>
                  </div>
                  <div className="ranking-bar">
                    <div className="ranking-bar-fill" style={{width: `${(a.comm/max)*100}%`, background: a.color}}/>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Forecast table */}
      <div>
        <div className="sec-head">
          <div>
            <div className="sec-title">Cierres previstos</div>
            <div className="text-muted" style={{fontSize: 12, marginTop: 4}}>
              Pipeline ponderado próximos 30 días
            </div>
          </div>
        </div>
        <div className="card" style={{padding: "6px 14px"}}>
          <table className="table">
            <thead>
              <tr>
                <th>Ref.</th>
                <th>Tipo</th>
                <th className="num">Precio</th>
                <th className="num">Prob.</th>
                <th className="num">Com. estimada</th>
                <th className="num">ETA</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {d.forecastClosings.map(c => (
                <tr key={c.ref}>
                  <td className="mono" style={{fontWeight:500}}>{c.ref}</td>
                  <td className="text-muted" style={{fontSize: 12}}>{c.type}</td>
                  <td className="num">{c.price.toLocaleString("es-ES")} €</td>
                  <td className="num" style={{color: c.prob > 80 ? "var(--green)" : c.prob > 65 ? "var(--amber)" : "var(--text-muted)"}}>{c.prob}%</td>
                  <td className="num text-blue" style={{fontWeight:600}}>{c.commission.toLocaleString("es-ES")} €</td>
                  <td className="num text-muted">{c.eta}</td>
                  <td style={{textAlign:"right"}}>
                    <button className="cta-ghost" onClick={() => onCta("VER CIERRE", c.ref)}>Ver</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ROI por agente */}
      <div>
        <div className="sec-head">
          <div>
            <div className="sec-title">ROI por agente</div>
            <div className="text-muted" style={{fontSize: 12, marginTop: 4}}>
              Comisiones generadas ÷ coste mensual · Abril
            </div>
          </div>
        </div>
        <div className="card" style={{padding: "6px 14px"}}>
          <table className="table">
            <thead>
              <tr>
                <th>Agente</th>
                <th>Oficina</th>
                <th className="num">Comisiones</th>
                <th className="num">Coste mes</th>
                <th className="num">ROI</th>
                <th className="num">% Stock muerto</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {d.agentROI.map(a => (
                <tr key={a.name}>
                  <td style={{fontWeight: 500}}>{a.name}</td>
                  <td className="text-muted">{a.office}</td>
                  <td className="num">{a.commissions.toLocaleString("es-ES")} €</td>
                  <td className="num text-muted">{a.cost.toLocaleString("es-ES")} €</td>
                  <td className="num" style={{
                    color: a.roi >= 3 ? "var(--green)" : a.roi >= 1 ? "var(--amber)" : "var(--red)",
                    fontWeight: 500, fontSize: 14
                  }}>{a.roi.toFixed(1)}x</td>
                  <td className="num" style={{color: a.dead > 40 ? "var(--red)" : a.dead > 20 ? "var(--amber)" : "var(--text-muted)"}}>
                    {a.dead}%
                  </td>
                  <td style={{textAlign:"right"}}>
                    {a.level === "bajo"
                      ? <button className="cta" onClick={() => onCta("CORREGIR AGENTE", a.name)}>CORREGIR AGENTE</button>
                      : <button className="cta-ghost" onClick={() => onCta("VER FICHA AGENTE", a.name)}>Ver detalle</button>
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

Object.assign(window, { TabNegocio });
