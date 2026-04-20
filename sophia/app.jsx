// Sophia chatbot flotante

const Sophia = ({ ctx, onClose }) => {
  const script = ctx && SophiaData.sophiaScripts[ctx.cta];
  const [messages, setMessages] = React.useState([]);
  const [typing, setTyping] = React.useState(true);
  const [input, setInput] = React.useState("");
  const bodyRef = React.useRef(null);

  React.useEffect(() => {
    setMessages([]);
    setTyping(true);
    const t = setTimeout(() => {
      setTyping(false);
      if (script) {
        setMessages([{ role: "sophia", text: script.message, quick: script.quick, context: script.context }]);
      } else {
        setMessages([{
          role: "sophia",
          text: "Hola Joaquín. ¿En qué te ayudo? Puedo revisar cartera, preparar bajadas de precio, redistribuir leads o abrir cualquier expediente.",
        }]);
      }
    }, 900);
    return () => clearTimeout(t);
  }, [ctx]);

  React.useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, typing]);

  const send = (text) => {
    if (!text.trim()) return;
    setMessages(m => [...m, { role: "user", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(m => [...m, {
        role: "sophia",
        text: "Perfecto. Preparo el borrador y te lo dejo en Acciones del día para tu aprobación. Te confirmo en menos de 2 minutos.",
      }]);
    }, 1100);
  };

  return (
    <div className="sophia-panel">
      <div className="sophia-head">
        <div className="sophia-title">
          <div className="sophia-mark">S</div>
          <div>
            <div className="sophia-name">Sophia</div>
            <div className="sophia-status">EN LÍNEA</div>
          </div>
        </div>
        <div className="header-btn" onClick={onClose} style={{width: 28, height: 28}}>{SophiaIcons.close}</div>
      </div>

      <div className="sophia-body" ref={bodyRef}>
        {ctx && script && (
          <div className="sophia-context-pill">CONTEXTO · {script.context} · {ctx.cta}</div>
        )}
        {messages.map((m, i) => (
          <React.Fragment key={i}>
            <div className={`sophia-msg ${m.role === "user" ? "user" : ""}`}>{m.text}</div>
            {m.quick && (
              <div className="sophia-quick">
                {m.quick.map(q => (
                  <button key={q} className="sophia-quick-btn" onClick={() => send(q)}>{q}</button>
                ))}
              </div>
            )}
          </React.Fragment>
        ))}
        {typing && (
          <div className="typing"><span></span><span></span><span></span></div>
        )}
      </div>

      <div className="sophia-input-wrap">
        <input
          className="sophia-input"
          placeholder="Escribe a Sophia…"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter") send(input); }}
        />
        <button className="sophia-send" onClick={() => send(input)}>{SophiaIcons.send}</button>
      </div>
    </div>
  );
};

const SophiaFab = ({ onClick }) => (
  <div className="sophia-fab" onClick={onClick} title="Abrir Sophia">
    <span className="fab-mark">ú</span>
  </div>
);

// App root
const App = () => {
  const [tab, setTab] = React.useState(() => localStorage.getItem("sophia.tab") || "hoy");
  const [office, setOffice] = React.useState(() => localStorage.getItem("sophia.office") || "Todas las oficinas");
  const [sophiaCtx, setSophiaCtx] = React.useState(null);
  const [sophiaOpen, setSophiaOpen] = React.useState(false);

  React.useEffect(() => { localStorage.setItem("sophia.tab", tab); }, [tab]);
  React.useEffect(() => { localStorage.setItem("sophia.office", office); }, [office]);

  const handleCta = (cta, ref) => {
    setSophiaCtx({ cta, ref });
    setSophiaOpen(true);
  };

  const handlePrompt = (cta, ref) => handleCta(cta, ref);

  return (
    <div className="shell">
      <Sidebar tab={tab} setTab={setTab} office={office} setOffice={setOffice} />
      <div className="main">
        <Header tab={tab} />
        <div className="content">
          {tab === "hoy"     && <TabHoy     onCta={handleCta} />}
          {tab === "negocio" && <TabNegocio onCta={handleCta} />}
          {tab === "cartera" && <TabCartera onCta={handleCta} />}
          {tab === "equipo"  && <TabEquipo  onCta={handleCta} />}
          {tab === "ai"      && <TabAI      onPrompt={handlePrompt} />}
        </div>
      </div>

      {sophiaOpen
        ? <Sophia ctx={sophiaCtx} onClose={() => setSophiaOpen(false)} />
        : <SophiaFab onClick={() => { setSophiaCtx(null); setSophiaOpen(true); }} />
      }
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
