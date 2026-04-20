// Iconos line (stroke 1.5px) estilo Lucide/Phosphor
const Icon = ({ path, size = 16, stroke = 1.5, fill = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor"
    strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
    {path}
  </svg>
);

const icons = {
  today:      <Icon path={<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>} />,
  business:   <Icon path={<><path d="M3 20h18"/><path d="M6 20V10"/><path d="M12 20V4"/><path d="M18 20v-7"/></>} />,
  portfolio:  <Icon path={<><rect x="3" y="5" width="18" height="15" rx="2"/><path d="M8 5V3m8 2V3M3 10h18"/></>} />,
  team:       <Icon path={<><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3 2.7-5 6-5s6 2 6 5"/><path d="M15 20c0-2 1.5-3.5 3.5-3.5"/></>} />,
  ai:         <Icon path={<><path d="M12 3l2.4 5.6L20 11l-5.6 2.4L12 19l-2.4-5.6L4 11l5.6-2.4z"/></>} />,
  bell:       <Icon path={<><path d="M6 8a6 6 0 0112 0c0 7 3 7 3 9H3c0-2 3-2 3-9z"/><path d="M10 21a2 2 0 004 0"/></>} />,
  search:     <Icon path={<><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.5-4.5"/></>} />,
  sparkle:    <Icon path={<><path d="M12 3v6m0 6v6M3 12h6m6 0h6"/></>} />,
  arrowUp:    <Icon path={<><path d="M7 17L17 7M8 7h9v9"/></>} size={12} />,
  arrowDown:  <Icon path={<><path d="M17 7L7 17M16 17H7v-9"/></>} size={12} />,
  chevronRight: <Icon path={<path d="M9 6l6 6-6 6"/>} size={14} />,
  chevronDown:  <Icon path={<path d="M6 9l6 6 6-6"/>} size={14} />,
  close:      <Icon path={<><path d="M6 6l12 12M18 6L6 18"/></>} size={18} />,
  send:       <Icon path={<><path d="M4 12l16-8-6 16-2-7-8-1z"/></>} />,
  dot:        <Icon path={<circle cx="12" cy="12" r="4"/>} fill="currentColor" />,
  building:   <Icon path={<><rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M9 11h2M9 15h2M14 7h1M14 11h1M14 15h1"/></>} />,
  user:       <Icon path={<><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></>} />,
  menu:       <Icon path={<><path d="M4 7h16M4 12h16M4 17h16"/></>} />,
  check:      <Icon path={<path d="M5 12l5 5L20 7"/>} size={14} />,
  trend:      <Icon path={<><path d="M3 17l6-6 4 4 7-7"/><path d="M14 8h6v6"/></>} />,
  home:       <Icon path={<><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></>} />,
  key:        <Icon path={<><circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l3 3"/></>} />,
};

window.SophiaIcons = icons;
window.SophiaIcon = Icon;
