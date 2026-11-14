/** Moka, la mascota del curso: una taza de café. */
export function Moka({ size = 28, className = '' }) {
  return (
    <svg className={`moka ${className}`} width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path className="moka-steam" d="M12 3c-2 2 2 3 0 5.5M18 3c-2 2 2 3 0 5.5" stroke="var(--accent)" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M5 12h19v8a8.5 8.5 0 0 1-8.5 8.5h-2A8.5 8.5 0 0 1 5 20z" fill="var(--blue)" />
      <path d="M24 14h1.5a3.5 3.5 0 0 1 0 7H23" stroke="var(--blue)" strokeWidth="2.2" fill="none" />
      <circle cx="11.5" cy="18" r="1.7" fill="#06101f" />
      <circle cx="17.5" cy="18" r="1.7" fill="#06101f" />
      <path d="M12.5 22.2c1.3 1.2 2.7 1.2 4 0" stroke="#06101f" strokeWidth="1.3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

const base = { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

export const IconGithub = (p) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
  </svg>
);
export const IconPlay = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4l14 8-14 8z" /></svg>
);
export const IconCheck = (p) => (
  <svg {...base} strokeWidth={3} {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
export const IconClock = () => (
  <svg {...base} width={14} height={14}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);
export const IconCode = () => (
  <svg {...base} width={14} height={14}><path d="M8 7l-5 5 5 5M16 7l5 5-5 5" /></svg>
);
export const IconMenu = () => (
  <svg {...base} width={20} height={20}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);
export const IconExam = () => (
  <svg {...base} width={14} height={14}><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></svg>
);
