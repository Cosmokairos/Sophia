// Shell: sidebar + header

const Sidebar = ({ tab, setTab, office, setOffice }) => {
  const [officeOpen, setOfficeOpen] = React.useState(false);
  const tabs = [
    { id: "hoy",      label: "Hoy",          icon: SophiaIcons.today },
    { id: "negocio",  label: "Negocio",      icon: SophiaIcons.business },
    { id: "cartera",  label: "Cartera",      icon: SophiaIcons.portfolio },
    { id: "equipo",   label: "Equipo",       icon: SophiaIcons.team },
    { id: "ai",       label: "Asistente IA", icon: SophiaIcons.ai },
  ];
  const user = SophiaData.currentUser;

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">P</div>
        <div>
          <div className="brand-name">Sophia</div>
          <div className="brand-sub">Percent · Dirección</div>
        </div>
      </div>

      <div className="office-selector" onClick={() => setOfficeOpen(v => !v)}>
        <div>
          <div className="label">Oficina</div>
          <div className="val">{office}</div>
        </div>
        {SophiaIcons.chevronDown}
        {officeOpen && (
          <div className="office-dropdown" onClick={(e) => e.stopPropagation()}>
            {SophiaData.offices.map(o => (
              <div key={o}
                className={`office-option ${o === office ? "active" : ""}`}
                onClick={() => { setOffice(o); setOfficeOpen(false); }}>
                {o}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="sidebar-pulse">
        <span className="pulse-dot"></span>
        <span className="pulse-name">Sophia</span> activa · 7 alertas
      </div>

      <nav className="nav">
        {tabs.map(t => (
          <div key={t.id}
            className={`nav-item ${tab === t.id ? "active" : ""}`}
            onClick={() => setTab(t.id)}>
            {t.icon}
            <span>{t.label}</span>
            {t.id === "hoy" && <span className="nav-badge">7</span>}
          </div>
        ))}
      </nav>

      <div className="nav-section">Accesos</div>
      <nav className="nav">
        <div className="nav-item"><span style={{width:16,height:16,display:"inline-block"}}>{SophiaIcons.search}</span><span>Buscar inmueble</span></div>
        <div className="nav-item"><span style={{width:16,height:16,display:"inline-block"}}>{SophiaIcons.building}</span><span>Captaciones</span></div>
      </nav>

      <div className="sidebar-footer">
        <div className="avatar">{user.initials}</div>
        <div>
          <div className="user-name">{user.name}</div>
          <div className="user-role">{user.role.toUpperCase()}</div>
        </div>
      </div>
    </aside>
  );
};

const Header = ({ tab }) => {
  const labels = { hoy: "Hoy", negocio: "Negocio", cartera: "Cartera", equipo: "Equipo", ai: "Asistente IA" };
  return (
    <header className="header">
      <div className="flex center gap-l">
        <div className="breadcrumb">
          <span>Sophia</span>
          <span className="sep">/</span>
          <span className="cur">{labels[tab]}</span>
        </div>
        <div className="date-chip">LUN · 20 ABR 2026</div>
      </div>
      <div className="header-right">
        <div className="header-search">
          {SophiaIcons.search}
          <input placeholder="Buscar inmueble, agente, lead…" />
          <kbd>⌘ K</kbd>
        </div>
        <div className="header-btn">
          {SophiaIcons.bell}
          <span className="badge-dot"></span>
        </div>
      </div>
    </header>
  );
};

Object.assign(window, { Sidebar, Header });
