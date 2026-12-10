import React, {useState} from 'react';
import {RoofingService} from '../data/services';

interface ServiceMediaProps {
  service: RoofingService;
  className?: string;
}

export const ServiceMedia: React.FC<ServiceMediaProps> = ({service, className = ''}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (service.image && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#0B1324] ${className}`}>
        <img
          src={service.image}
          alt={service.imageAlt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  // Bespoke technical architectural cross-section SVG schematic for non-photo service slots
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#080B10] via-[#0B1324] to-[#13203B] flex flex-col justify-between p-6 text-white ${className}`}
      role="img"
      aria-label={service.imageAlt}
    >
      <div className="flex items-center justify-between text-xs text-[#C6A15B] font-mono tabular-nums">
        <span>SPEC {service.index}</span>
        <span>{service.category}</span>
      </div>

      <svg
        viewBox="0 0 320 140"
        className="w-full h-28 my-2 text-[#C6A15B]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${service.id}`} width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M 16 0 L 0 0 0 16" stroke="rgba(255,255,255,0.06)" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="320" height="140" fill={`url(#grid-${service.id})`} />

        {service.diagramType === 'flat' && (
          <>
            <rect x="24" y="88" width="272" height="16" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
            <rect x="24" y="68" width="272" height="18" stroke="#C6A15B" strokeWidth="1.2" strokeDasharray="4 3" />
            <path d="M24 62 H296" stroke="#FFFFFF" strokeWidth="2" />
            <path d="M24 54 H296" stroke="#C6A15B" strokeWidth="2.5" />
            <path d="M24 54 V30 H38" stroke="#C6A15B" strokeWidth="2" />
            <path d="M296 54 V30 H282" stroke="#C6A15B" strokeWidth="2" />
            <text x="34" y="45" fill="rgba(255,255,255,0.7)" fontSize="9" fontFamily="monospace">
              CAP SHEET · MEMBRANE · WARM DECK
            </text>
          </>
        )}

        {service.diagramType === 'lead' && (
          <>
            <rect x="115" y="18" width="90" height="60" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
            <path d="M40 112 L115 78 H205 L280 112" stroke="#FFFFFF" strokeWidth="1.8" />
            <path
              d="M115 44 L132 54 L132 66 L148 76 L115 78 Z"
              fill="rgba(198,161,91,0.22)"
              stroke="#C6A15B"
              strokeWidth="1.8"
            />
            <path d="M98 86 L115 78 H205 L222 86" stroke="#C6A15B" strokeWidth="2.5" />
            <text x="126" y="38" fill="rgba(255,255,255,0.75)" fontSize="9" fontFamily="monospace">
              CODE 5 LEAD
            </text>
          </>
        )}

        {service.diagramType === 'gutter' && (
          <>
            <path d="M24 44 L210 92" stroke="#FFFFFF" strokeWidth="2" />
            <path d="M24 56 L200 100" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
            <path d="M204 94 C204 114, 236 114, 236 94" stroke="#C6A15B" strokeWidth="2.5" />
            <path d="M220 109 V132" stroke="#C6A15B" strokeWidth="2.5" />
            <text x="36" y="34" fill="rgba(255,255,255,0.7)" fontSize="9" fontFamily="monospace">
              EAVES · DEEP-FLOW OUTLET
            </text>
          </>
        )}

        {service.diagramType === 'solar' && (
          <>
            <path d="M30 108 L160 36 L290 108" stroke="rgba(255,255,255,0.5)" strokeWidth="1.8" />
            <path
              d="M84 78 L150 42 L170 53 L104 89 Z"
              fill="rgba(198,161,91,0.18)"
              stroke="#C6A15B"
              strokeWidth="1.8"
            />
            <line x1="100" y1="69" x2="120" y2="80" stroke="#C6A15B" strokeWidth="1" />
            <line x1="125" y1="56" x2="145" y2="67" stroke="#C6A15B" strokeWidth="1" />
            <text x="176" y="100" fill="rgba(255,255,255,0.7)" fontSize="9" fontFamily="monospace">
              FLUSH IN-ROOF ARRAY
            </text>
          </>
        )}

        {(service.diagramType === 'slate' || service.diagramType === 'repair') && (
          <>
            <path d="M28 106 L160 32 L292 106" stroke="#FFFFFF" strokeWidth="2" />
            <path d="M48 106 L160 44 L272 106" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" strokeDasharray="4 3" />
            <circle cx="160" cy="32" r="5" fill="#C6A15B" />
            <path d="M88 73 L116 57" stroke="#C6A15B" strokeWidth="2.5" />
            <path d="M204 57 L232 73" stroke="#C6A15B" strokeWidth="2.5" />
            <text x="104" y="122" fill="rgba(255,255,255,0.7)" fontSize="9" fontFamily="monospace">
              PITCHED TIMBER · BATTEN · SLATE
            </text>
          </>
        )}
      </svg>

      <div className="flex items-center justify-between border-t border-white/10 pt-3">
        <span className="text-xs font-medium text-slate-300 truncate">{service.title}</span>
        <span className="text-[11px] font-mono text-[#C6A15B]">LONDON UK</span>
      </div>
    </div>
  );
};
