/* ============ Icon set (simple line icons) ============ */
const ICON_PATHS = {
  cards: '<rect x="3" y="6" width="11" height="14" rx="2"/><path d="M8.5 3.5 19 6l2.2 8.4a2 2 0 0 1-1.4 2.4L17 17.6"/>',
  agent: '<circle cx="12" cy="8" r="3.2"/><path d="M5 21a7 7 0 0 1 14 0"/><path d="M12 2v1.6M19.4 5.6l-1.1 1.1M22 12h-1.6M4 12H2.4M5.7 6.7 4.6 5.6"/>',
  bot: '<rect x="4" y="8" width="16" height="11" rx="2.5"/><path d="M12 8V4M9 13h.01M15 13h.01M8 19v2M16 19v2"/><circle cx="12" cy="3" r="1.3"/>',
  brain: '<path d="M9.5 4.5a2.5 2.5 0 0 0-2.4 3.1A2.6 2.6 0 0 0 5.5 12a2.6 2.6 0 0 0 1.3 4.3A2.5 2.5 0 0 0 12 18V5a2.5 2.5 0 0 0-2.5-.5Z"/><path d="M14.5 4.5a2.5 2.5 0 0 1 2.4 3.1A2.6 2.6 0 0 1 18.5 12a2.6 2.6 0 0 1-1.3 4.3A2.5 2.5 0 0 1 12 18"/>',
  chart: '<path d="M4 4v16h16"/><path d="M8 16v-4M12 16v-7M16 16v-2M20 16V8"/>',
  code: '<path d="m8 6-5 6 5 6M16 6l5 6-5 6M13.5 4l-3 16"/>',
  layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  ai: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><rect x="7" y="7" width="10" height="10" rx="2.5"/><path d="M10 10.5h4M10 13.5h4"/>',
  tool: '<path d="M14.7 6.3a4 4 0 0 0-5.2 5.2L4 17l3 3 5.5-5.5a4 4 0 0 0 5.2-5.2l-2.6 2.6-2-2 2.6-2.6Z"/>',
  flow: '<rect x="3" y="4" width="6" height="6" rx="1.5"/><rect x="15" y="14" width="6" height="6" rx="1.5"/><path d="M9 7h6a3 3 0 0 1 3 3v4"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  link: '<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5"/>',
  github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-1-2.6c3-.3 6.2-1.5 6.2-6.7A5.2 5.2 0 0 0 19.9 5 4.9 4.9 0 0 0 19.8 1.4S18.6 1 16 2.8a13.4 13.4 0 0 0-7 0C6.4 1 5.2 1.4 5.2 1.4A4.9 4.9 0 0 0 5.1 5a5.2 5.2 0 0 0-1.4 3.7c0 5.2 3.2 6.4 6.2 6.7a3.4 3.4 0 0 0-1 2.6V22"/>',
  linkedin: '<rect x="2" y="3" width="20" height="18" rx="2.5"/><path d="M7 10v7M7 7v.01M11.5 17v-4a2 2 0 0 1 4 0v4M11.5 17v-7"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
  whatsapp: '<path d="M3 21l1.6-4.5A8 8 0 1 1 8 19.4L3 21Z"/><path d="M9 9.5c.4 2 2.5 4 4.5 4.5.7-.6 1.2-1.4 2-1l1.2.8c.3.4.2.8 0 1.2-.6 1-2 1.3-3.3.8C11 15 9 13 8.2 10.8c-.5-1.3-.2-2.7.8-3.3.4-.2.8-.3 1.2 0l.8 1.2c.4.8-.4 1.3-1 2Z"/>',
  download: '<path d="M12 3v12M7 11l5 5 5-5M5 21h14"/>',
  spark: '<path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6L12 3Z"/>',
};

export function Icon({ name, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round"
      dangerouslySetInnerHTML={{ __html: ICON_PATHS[name] || "" }} />
  );
}
