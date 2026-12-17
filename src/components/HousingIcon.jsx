import { useId } from "react";

const INK = "#1E2422";
const ACCENT = "#B9522C";
const OCHRE = "#D59A2D";
const CARD = "#FFFDF9";
const SAND = "#EAE4D8";

/**
 * Архитектурные пиктограммы типов жилья для первого шага калькулятора.
 * Нарисованы как мини-планы: бетонное ядро, White Box и вторичка с демонтажем.
 */
export default function HousingIcon({ type, className = "h-16 w-[92px]" }) {
  const uid = useId().replace(/:/g, "");

  return (
    <svg viewBox="0 0 92 64" className={className} role="img" aria-hidden="true" fill="none">
      <defs>
        <pattern id={`hatch-${uid}`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke={INK} strokeOpacity="0.16" strokeWidth="1" />
        </pattern>
      </defs>

      {/* Внешний контур квартиры */}
      <rect x="10" y="8" width="72" height="46" rx="1.5" fill={CARD} stroke={INK} strokeWidth="2.2" />

      {/* Окна: охристые вставки в наружных стенах */}
      <path d="M22 8h16M50 8h24M82 20v14" stroke={OCHRE} strokeWidth="3.6" strokeLinecap="butt" />

      {type === "concrete" && (
        <>
          <rect x="11.2" y="9.2" width="69.6" height="43.6" fill={`url(#hatch-${uid})`} />
          {/* Бетонные стены-ядра */}
          <path d="M45 9v13M45 28v24" stroke={INK} strokeWidth="2" strokeDasharray="3 3" strokeOpacity="0.35" />
          <circle cx="28" cy="31" r="3" fill={ACCENT} />
          <circle cx="64" cy="31" r="3" fill={ACCENT} />
          <path d="M28 31h36" stroke={ACCENT} strokeWidth="1.2" strokeDasharray="2 3" />
          {/* Размерные засечки */}
          <path d="M10 58h72M10 55v6M82 55v6" stroke={INK} strokeOpacity="0.35" strokeWidth="1.2" />
          <path d="M14 12l4 4M18 12l-4 4" stroke={ACCENT} strokeWidth="1.2" strokeLinecap="round" />
        </>
      )}

      {type === "whitebox" && (
        <>
          {/* Базовая стяжка и перегородки от застройщика */}
          <rect x="11.2" y="9.2" width="69.6" height="43.6" fill={SAND} fillOpacity="0.55" />
          <path d="M42 8v15M42 29v25M42 36h40" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          {/* Дверные проёмы */}
          <path d="M42 23a6 6 0 0 1 6 6" stroke={INK} strokeWidth="1.2" strokeOpacity="0.5" />
          <path d="M56 36v6" stroke={INK} strokeWidth="2.4" strokeLinecap="round" stroke={CARD} />
          {/* Разметка чистовой отделки */}
          <rect x="14.5" y="12" width="24" height="20" rx="1" stroke={OCHRE} strokeWidth="1.3" strokeDasharray="3 2.5" />
          <rect x="46" y="12" width="30" height="20" rx="1" stroke={OCHRE} strokeWidth="1.3" strokeDasharray="3 2.5" />
          <circle cx="59" cy="46" r="2.2" fill={ACCENT} />
          <path d="M17 49h10" stroke={ACCENT} strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {type === "secondary" && (
        <>
          <rect x="11.2" y="9.2" width="69.6" height="43.6" fill={SAND} fillOpacity="0.45" />
          {/* Старые перегородки */}
          <path d="M38 8v13M38 29v25M62 36h20" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M38 21a7 7 0 0 1 7 7" stroke={INK} strokeWidth="1.2" strokeOpacity="0.5" />
          {/* Демонтируемая перегородка */}
          <path d="M38 34h24" stroke={ACCENT} strokeWidth="2" strokeDasharray="4 3" strokeLinecap="round" />
          <path d="M46 30l8 8M54 30l-8 8" stroke={ACCENT} strokeWidth="1.6" strokeLinecap="round" />
          {/* Штриховка демонтажа */}
          <rect x="15" y="13" width="18" height="15" rx="1" fill={`url(#hatch-${uid})`} stroke={ACCENT} strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="3 2.5" />
          <circle cx="68" cy="50" r="2.2" fill={ACCENT} />
        </>
      )}
    </svg>
  );
}
