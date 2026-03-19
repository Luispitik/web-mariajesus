interface ServiceIconProps {
  id: string;
  className?: string;
}

const icons: Record<string, React.ReactNode> = {
  compraventa: (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 4L4 20h6v20h10V30h8v10h10V20h6L24 4z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 22h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 16v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  alquiler: (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="20" width="20" height="22" rx="2" stroke="currentColor" strokeWidth="2" />
      <circle cx="24" cy="31" r="4" stroke="currentColor" strokeWidth="2" />
      <path d="M24 35v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 20V14a6 6 0 1112 0v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  "obra-nueva": (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 42h32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 42V18l12-12 12 12v24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="19" y="26" width="10" height="16" rx="1" stroke="currentColor" strokeWidth="2" />
      <path d="M24 26v-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M21 20h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M15 22h4M29 22h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  traspasos: (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="32" height="32" rx="3" stroke="currentColor" strokeWidth="2" />
      <path d="M16 18h16M16 24h16M16 30h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M32 28l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M36 32H28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  hipotecas: (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="12" width="36" height="24" rx="3" stroke="currentColor" strokeWidth="2" />
      <path d="M6 20h36" stroke="currentColor" strokeWidth="2" />
      <path d="M14 28h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="34" cy="28" r="3" stroke="currentColor" strokeWidth="2" />
      <path d="M24 4l-6 8h12l-6-8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  asesoria: (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="14" r="8" stroke="currentColor" strokeWidth="2" />
      <path d="M24 22v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 28h12l2 14H16l2-14z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 34h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  reformas: (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M28 6l-4 4 10 10 4-4a2.83 2.83 0 00-4-4l-2-2a2.83 2.83 0 00-4 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 10L10 24l-4 14 14-4 14-14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 22l8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  administracion: (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="14" width="32" height="28" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M8 14l16-8 16 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 22v12M24 22v12M32 22v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 34h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  fotografia: (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="14" width="36" height="24" rx="3" stroke="currentColor" strokeWidth="2" />
      <circle cx="24" cy="26" r="7" stroke="currentColor" strokeWidth="2" />
      <circle cx="24" cy="26" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M18 14l2-4h8l2 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="36" cy="20" r="1.5" fill="currentColor" />
    </svg>
  ),
  valoraciones: (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 40V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M16 40V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 40V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M32 40V18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M40 40V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M6 40h36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M8 16l8 6 8-10 8 6 8-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  ),
};

export default function ServiceIcon({ id, className = "w-10 h-10" }: ServiceIconProps) {
  const icon = icons[id];
  if (!icon) return null;
  return <div className={`${className} text-gold`}>{icon}</div>;
}
