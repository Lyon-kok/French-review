import React from 'react';

interface ParisBannerProps {
  badge: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export const ParisBanner: React.FC<ParisBannerProps> = ({
  badge,
  title,
  subtitle,
  action,
}) => {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#EEF4FF] via-[#F4F7FF] to-[#E6EEFF] border border-[#DCE5F7] px-6 py-6 sm:px-8">
      {/* Inline SVG Paris skyline decoration */}
      <svg
        aria-hidden="true"
        viewBox="0 0 460 150"
        className="pointer-events-none absolute right-0 bottom-0 h-full w-auto max-w-[36%] lg:max-w-[46%] opacity-85 hidden md:block"
      >
        <defs>
          <linearGradient id="sunGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FCA5A5" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FDBA74" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        {/* Warm sun */}
        <circle cx="330" cy="68" r="42" fill="url(#sunGrad)" />
        {/* Soft clouds */}
        <ellipse cx="140" cy="36" rx="34" ry="10" fill="#FFFFFF" fillOpacity="0.7" />
        <ellipse cx="265" cy="24" rx="28" ry="8" fill="#FFFFFF" fillOpacity="0.65" />
        {/* Parisian rooftops left */}
        <rect x="75" y="102" width="44" height="48" rx="2" fill="#CBD8F4" />
        <polygon points="72,102 97,82 122,102" fill="#94AEDF" />
        <rect x="122" y="110" width="38" height="40" rx="2" fill="#DCE5F8" />
        {/* Eiffel Tower */}
        <path
          d="M276 150 L289 102 L294 52 L298 18 L302 52 L307 102 L320 150 L310 150 C306 135 290 135 286 150 Z"
          fill="#2B4C9B"
        />
        <rect x="287" y="100" width="22" height="4" fill="#1E3A8A" />
        <rect x="291" y="64" width="14" height="3" fill="#1E3A8A" />
        {/* Right Haussmann building + Tricolore */}
        <rect x="355" y="88" width="88" height="62" rx="3" fill="#DCE5F8" />
        <polygon points="352,88 399,70 446,88" fill="#94AEDF" />
        <rect x="368" y="100" width="10" height="14" rx="1" fill="#93C5FD" />
        <rect x="386" y="100" width="10" height="14" rx="1" fill="#93C5FD" />
        <rect x="404" y="100" width="10" height="14" rx="1" fill="#93C5FD" />
        <rect x="422" y="100" width="10" height="14" rx="1" fill="#93C5FD" />
        {/* French flag accent */}
        <line x1="342" y1="90" x2="342" y2="150" stroke="#475569" strokeWidth="2" />
        <rect x="343" y="91" width="6" height="11" fill="#1D4ED8" />
        <rect x="349" y="91" width="6" height="11" fill="#FFFFFF" />
        <rect x="355" y="91" width="6" height="11" fill="#E11D48" />
        {/* Trees */}
        <circle cx="220" cy="136" r="14" fill="#93B2E8" fillOpacity="0.65" />
        <circle cx="242" cy="140" r="11" fill="#7D9FD9" fillOpacity="0.65" />
        <circle cx="445" cy="137" r="13" fill="#93B2E8" fillOpacity="0.65" />
      </svg>

      <div className="relative z-10 md:max-w-[64%] lg:max-w-2xl">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E40AF] bg-white/80 backdrop-blur px-2.5 py-1 rounded-full border border-blue-100 mb-2.5">
          {badge}
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1.5 text-sm text-slate-600">{subtitle}</p>
        )}
        {action && <div className="mt-4 flex flex-wrap items-center gap-2.5">{action}</div>}
      </div>
    </div>
  );
};
