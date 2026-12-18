import { useMemo, useState } from "react";
import {
  ArrowRight,
  Cable,
  Check,
  CircuitBoard,
  Droplets,
  Info,
  Layers,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
  Wrench,
} from "lucide-react";
import {
  ENGINEERING_PACKAGES,
  PREVIEW_AREA,
  REPAIR_CLASSES,
  getEngineerRecommendation,
  getEngineeringPackage,
  getRepairClass,
} from "../data/configurator";
import { cn, formatNumber, formatPrice } from "../lib/utils";
import Reveal, { SectionHeading } from "./Reveal";
import { Button } from "./ui";

/* -------------------------------------------------------------------------- */
/*                            План квартиры (SVG)                             */
/* -------------------------------------------------------------------------- */

const WALL = "#1E2422";
const ACCENT = "#B9522C";
const OCHRE = "#D59A2D";
const PAPER = "#FFFDF9";
const MUTED = "#8B867C";

/** Точки электрики на плане: показываем часть в зависимости от класса ремонта. */
const POINTS = [
  [44, 34], [88, 34], [140, 34], [184, 34], [244, 34], [286, 34], [322, 34],
  [34, 72], [186, 74], [244, 74], [322, 74],
  [34, 108], [96, 96], [140, 120], [184, 112], [286, 112], [322, 112],
  [54, 128], [236, 128], [310, 128],
  [36, 176], [84, 158], [84, 214], [130, 158], [130, 226], [174, 158], [174, 226],
  [212, 158], [212, 226], [258, 158], [304, 158], [258, 226], [322, 226], [286, 200],
];

const CLASS_POINT_COUNT = { basic: 12, capital: 22, designer: 34 };

function FloorPlan({ classId, packageId }) {
  const pointCount = CLASS_POINT_COUNT[classId] ?? 22;
  const comfort = packageId === "comfort";

  return (
    <svg
      viewBox="0 0 360 268"
      className="h-auto w-full"
      role="img"
      aria-label={`План квартиры ${PREVIEW_AREA} м²: кухня-гостиная, спальня, кабинет, санузел и прихожая`}
    >
      {/* Размерные линии */}
      <g stroke={WALL} strokeOpacity="0.35" strokeWidth="1" fill="none">
        <path d="M22 9h316M22 6v6M338 6v6" />
        <path d="M9 20v220M6 20h6M6 240h6" />
      </g>
      <text x="180" y="6.5" textAnchor="middle" fontSize="7" fontFamily="JetBrains Mono, monospace" fill={MUTED}>
        9 600
      </text>
      <text
        x="5.5"
        y="130"
        textAnchor="middle"
        fontSize="7"
        fontFamily="JetBrains Mono, monospace"
        fill={MUTED}
        transform="rotate(-90 5.5 130)"
      >
        6 700
      </text>

      {/* Заливка помещений */}
      <rect x="22" y="20" width="316" height="220" fill={PAPER} />
      <rect x="22" y="20" width="178" height="116" fill="#F4F0E8" />
      <rect x="200" y="20" width="138" height="116" fill="#F8ECD2" fillOpacity="0.45" />
      <rect x="196" y="136" width="142" height="104" fill="#F4F0E8" />
      <rect x="22" y="136" width="74" height="104" fill="#E9EEF0" fillOpacity="0.7" />

      {/* Мебель: спальня */}
      <g stroke={WALL} strokeOpacity="0.28" strokeWidth="1" fill="none">
        <rect x="42" y="44" width="62" height="78" rx="2" />
        <path d="M42 58h62M64 44v14M82 44v14" />
        <rect x="160" y="28" width="30" height="42" rx="2" />
        <path d="M160 56h30" />
        <circle cx="42" cy="34" r="5" />
      </g>

      {/* Мебель: кухня-гостиная */}
      <g stroke={WALL} strokeOpacity="0.3" strokeWidth="1" fill="none">
        <path d="M320 28v98h16" />
        <rect x="323" y="38" width="12" height="20" rx="1" />
        <circle cx="329" cy="72" r="4" />
        <circle cx="329" cy="86" r="4" />
        <path d="M323 92h12M329 92v12" />
        <rect x="236" y="62" width="64" height="38" rx="3" />
        <path d="M236 74h64" />
        <circle cx="256" cy="40" r="15" />
        <circle cx="256" cy="40" r="9" strokeDasharray="2 2" />
      </g>

      {/* Мебель: кабинет */}
      <g stroke={WALL} strokeOpacity="0.3" strokeWidth="1" fill="none">
        <rect x="300" y="162" width="26" height="62" rx="2" />
        <circle cx="280" cy="192" r="8" />
        <rect x="212" y="214" width="46" height="16" rx="2" />
      </g>

      {/* Мебель: санузел */}
      <g stroke={WALL} strokeOpacity="0.32" strokeWidth="1" fill="none">
        <rect x="62" y="148" width="26" height="18" rx="4" />
        <ellipse cx="75" cy="172" rx="9" ry="11" />
        <rect x="28" y="206" width="28" height="28" rx="2" />
        <path d="M28 206l28 28M56 206l-28 28" />
        <circle cx="40" cy="172" r="5" />
      </g>

      {/* Наружные стены с проёмами под окна и входную дверь */}
      <g stroke={WALL} strokeWidth="5" fill="none" strokeLinecap="butt">
        <path d="M19.5 20h42.5M110 20h138M310 20h30.5" />
        <path d="M22 17.5v44.5M22 104v138.5" />
        <path d="M338 17.5v48.5M338 112v130.5" />
        <path d="M19.5 240h108.5M156 240h184.5" />
      </g>
      {/* Оконные заполнения */}
      <g stroke={OCHRE} strokeWidth="2" fill="none">
        <path d="M62 20h48M62 23h48" />
        <path d="M248 20h62M248 23h62" />
        <path d="M22 62v42M25 62v42" />
        <path d="M338 66v46M335 66v46" />
      </g>

      {/* Внутренние перегородки с дверными проёмами */}
      <g stroke={WALL} strokeWidth="3.2" fill="none" strokeLinecap="butt">
        <path d="M22 136h90M140 136h32M200 136h36M264 136h74" />
        <path d="M200 20v116" />
        <path d="M96 136v32M96 192v48" />
        <path d="M196 136v30M196 192v48" />
      </g>

      {/* Дверные полотна и дуги */}
      <g stroke={WALL} strokeOpacity="0.35" strokeWidth="1.2" fill="none">
        <path d="M112 136v-26M140 136v-26" strokeOpacity="0" />
        <path d="M112 136v26M140 136v26" strokeOpacity="0" />
        <path d="M112 136v28" />
        <path d="M112 164A28 28 0 0 0 140 136" />
        <path d="M264 136v28" />
        <path d="M264 164A28 28 0 0 1 236 136" />
        <path d="M96 168h26" />
        <path d="M122 168A26 26 0 0 1 96 194" />
        <path d="M196 168h26" />
        <path d="M222 168A26 26 0 0 0 196 194" />
        <path d="M128 240v-28" />
        <path d="M128 212A28 28 0 0 1 156 240" />
      </g>

      {/* Инженерия: коллектор и защита от протечек */}
      <g>
        <rect x="100" y="140" width="16" height="20" rx="2" fill={comfort ? ACCENT : WALL} fillOpacity={comfort ? 0.9 : 0.25} />
        <path d="M104 146h8M104 150h8M104 154h8" stroke={PAPER} strokeWidth="1.2" />
        {comfort ? (
          <>
            <circle cx="122" cy="222" r="5.5" fill={PAPER} stroke={ACCENT} strokeWidth="1.6" />
            <path d="M119.5 222a2.5 2.5 0 0 1 5 0c0 1.6-2.5 3.4-2.5 3.4s-2.5-1.8-2.5-3.4Z" fill={ACCENT} />
            <path d="M112 148h42" stroke={ACCENT} strokeWidth="1" strokeDasharray="2 2" />
          </>
        ) : null}
      </g>

      {/* Точки электрики */}
      <g fill={OCHRE}>
        {POINTS.slice(0, pointCount).map(([x, y], index) => (
          <circle key={`${x}-${y}-${index}`} cx={x} cy={y} r={index >= 21 ? 2 : 1.9} stroke={PAPER} strokeWidth="0.8" />
        ))}
      </g>

      {/* Подписи помещений */}
      <g fontFamily="JetBrains Mono, monospace" fontSize="6.6" fontWeight="600" fill={WALL} fillOpacity="0.62" letterSpacing="0.7">
        <text x="124" y="130" textAnchor="middle">СПАЛЬНЯ</text>
        <text x="268" y="120" textAnchor="middle">КУХНЯ-ГОСТИНАЯ</text>
        <text x="270" y="206" textAnchor="middle">КАБИНЕТ</text>
        <text x="148" y="184" textAnchor="middle">ПРИХОЖАЯ</text>
        <text x="62" y="200" textAnchor="middle">С/У</text>
      </g>

      {/* Штамп чертежа */}
      <g>
        <rect x="244" y="246" width="102" height="17" rx="2" fill="none" stroke={WALL} strokeOpacity="0.3" />
        <text x="250" y="257.5" fontFamily="JetBrains Mono, monospace" fontSize="6.6" fill={WALL} fillOpacity="0.6">
          ПЛАН • {PREVIEW_AREA} м² • М 1:50
        </text>
      </g>
      <g>
        <circle cx="30" cy="256" r="5" fill="none" stroke={WALL} strokeOpacity="0.45" />
        <path d="M30 251v10M27.5 253.5l5 5M32.5 253.5l-5 5" stroke={WALL} strokeOpacity="0.45" strokeWidth="0.8" />
        <text x="40" y="258.5" fontFamily="JetBrains Mono, monospace" fontSize="6.6" fill={WALL} fillOpacity="0.55">
          СЕВЕР
        </text>
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */

const TONES = {
  perfect: {
    wrapper: "border-accent/30 bg-accent-soft",
    title: "text-accent-dark",
    icon: Sparkles,
    iconClass: "text-accent",
  },
  note: {
    wrapper: "border-line bg-paper",
    title: "text-ink",
    icon: Info,
    iconClass: "text-muted",
  },
  warning: {
    wrapper: "border-ochre/50 bg-ochre-soft",
    title: "text-ochre-dark",
    icon: TriangleAlert,
    iconClass: "text-ochre-dark",
  },
};

function RadioMark({ active }) {
  return (
    <span
      className={cn(
        "grid h-5 w-5 shrink-0 place-items-center rounded-full border transition",
        active ? "border-accent bg-accent text-white" : "border-line-strong bg-card text-transparent"
      )}
      aria-hidden="true"
    >
      <Check className="h-3 w-3" strokeWidth={3} />
    </span>
  );
}

export default function Configurator({ onCallEngineer }) {
  const [classId, setClassId] = useState("capital");
  const [packageId, setPackageId] = useState("comfort");

  const repairClass = useMemo(() => getRepairClass(classId), [classId]);
  const engineering = useMemo(() => getEngineeringPackage(packageId), [packageId]);
  const recommendation = useMemo(() => getEngineerRecommendation(classId, packageId), [classId, packageId]);
  const comfort = packageId === "comfort";

  const tone = TONES[recommendation.tone] ?? TONES.note;
  const pointCount = CLASS_POINT_COUNT[classId] ?? 22;
  const perM2 = repairClass.pricePerM2 + engineering.pricePerM2;
  const total = perM2 * PREVIEW_AREA;

  const works = repairClass.works.map((work, index) => {
    if (index === 2) {
      return {
        ...work,
        detail: comfort ? "щит ABB/IEK с реле напряжения, кабель ВВГнг-LS" : "кабель ВВГнг-LS, щит IEK, подрозетники",
      };
    }
    if (index === 3) {
      return {
        ...work,
        detail: comfort ? "коллекторная разводка Rehau, защита от протечек Neptun" : "полипропилен PPR, опрессовка системы",
      };
    }
    return work;
  });

  return (
    <section id="packages" className="relative border-b border-line bg-paper">
      <div
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Соберите комплектацию ремонта"
            title="Конфигуратор класса ремонта и инженерии"
            subtitle="Выберите класс работ и инженерный пакет — план квартиры, цена за м² и рекомендация инженера обновятся сразу. В превью показана квартира 64 м², как в проекте ЖК «Символ»."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.02fr] lg:gap-8">
          {/* ------------------------------ Выбор ------------------------------ */}
          <Reveal className="space-y-8">
            <div>
              <div className="mb-3 flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-xl border border-line bg-card text-accent">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[15px] font-bold leading-none text-ink">Класс ремонта</h3>
                  <p className="mt-1 text-[12px] text-muted">Что входит в работы «под ключ»</p>
                </div>
              </div>

              <div className="space-y-2.5" role="radiogroup" aria-label="Класс ремонта">
                {REPAIR_CLASSES.map((item) => {
                  const active = item.id === classId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setClassId(item.id)}
                      className={cn(
                        "group w-full rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:ring-4 focus-visible:ring-accent/20 sm:p-4.5",
                        active
                          ? "border-accent bg-card shadow-soft ring-2 ring-accent/15"
                          : "border-line bg-card/70 hover:border-ink/25 hover:bg-card hover:shadow-soft"
                      )}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[15px] font-bold leading-tight text-ink sm:text-[16px]">{item.name}</p>
                          <p className="mt-1 text-[12.5px] leading-snug text-muted">{item.short}</p>
                        </div>
                        <div className="flex shrink-0 flex-col items-end gap-2">
                          <RadioMark active={active} />
                          <span
                            className={cn(
                              "whitespace-nowrap rounded-lg px-2 py-1 font-mono text-[12px] font-bold",
                              active ? "bg-accent-soft text-accent-dark" : "bg-paper-deep text-muted"
                            )}
                          >
                            от {formatNumber(item.pricePerM2)} ₽/м²
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className={cn(
                              "rounded-md border px-2 py-0.5 text-[11px] font-medium",
                              active ? "border-accent/20 bg-accent-soft/60 text-accent-dark" : "border-line bg-paper/70 text-muted"
                            )}
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>

                      {active ? (
                        <p className="mt-3 border-t border-line/80 pt-3 text-[12.5px] leading-relaxed text-ink/80">
                          {item.description}
                        </p>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-3 flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-xl border border-line bg-card text-accent">
                  <CircuitBoard className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[15px] font-bold leading-none text-ink">Инженерный пакет</h3>
                  <p className="mt-1 text-[12px] text-muted">Электрика, водоснабжение и защита от протечек</p>
                </div>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2" role="radiogroup" aria-label="Инженерный пакет">
                {ENGINEERING_PACKAGES.map((item) => {
                  const active = item.id === packageId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setPackageId(item.id)}
                      className={cn(
                        "flex h-full flex-col rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:ring-4 focus-visible:ring-accent/20",
                        active
                          ? "border-accent bg-card shadow-soft ring-2 ring-accent/15"
                          : "border-line bg-card/70 hover:border-ink/25 hover:bg-card hover:shadow-soft"
                      )}
                    >
                      <div className="flex w-full items-start justify-between gap-2">
                        <div>
                          <p className="text-[15px] font-bold leading-none text-ink">{item.name}</p>
                          <p className="mt-1.5 font-mono text-[12px] font-semibold text-accent-dark">
                            {item.pricePerM2 === 0 ? "включено в класс" : `+${formatNumber(item.pricePerM2)} ₽/м²`}
                          </p>
                        </div>
                        <RadioMark active={active} />
                      </div>

                      <p className="mt-2.5 text-[12.5px] font-medium leading-snug text-ink/85">{item.summary}</p>

                      <ul className="mt-3 space-y-1.5 border-t border-line/80 pt-3">
                        {item.details.map((detail) => (
                          <li key={detail} className="flex gap-2 text-[12px] leading-snug text-muted">
                            <Check
                              className={cn("mt-0.5 h-3.5 w-3.5 shrink-0", active ? "text-accent" : "text-muted/60")}
                              strokeWidth={3}
                              aria-hidden="true"
                            />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-line bg-card/80 p-4">
              <ShieldCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent" aria-hidden="true" />
              <p className="text-[12.5px] leading-relaxed text-muted">
                Комплектация — ориентир для расчёта. После бесплатного замера инженер уточнит объёмы и зафиксирует точную
                цену выбранного класса в договоре.
              </p>
            </div>
          </Reveal>

          {/* --------------------------- Live-превью --------------------------- */}
          <Reveal delay={100}>
            <div className="overflow-hidden rounded-3xl border border-line bg-card shadow-lift lg:sticky lg:top-24">
              <div className="flex items-center justify-between gap-4 border-b border-line bg-paper/70 px-4 py-3.5 sm:px-5">
                <div>
                  <h3 className="text-[14.5px] font-bold leading-none text-ink">Ваша комплектация</h3>
                  <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
                    {repairClass.name} • {engineering.name}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-card px-2.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-muted">
                  <span className="animate-live-dot h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  Live-превью
                </span>
              </div>

              <div className="p-4 sm:p-5">
                <div className="rounded-2xl border border-line bg-paper/60 p-2 sm:p-3">
                  <FloorPlan classId={classId} packageId={packageId} />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="rounded-xl border border-line bg-paper/60 px-3 py-2.5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.11em] text-muted">Площадь</p>
                    <p className="mt-1 font-mono text-[15px] font-bold leading-none text-ink">{PREVIEW_AREA} м²</p>
                  </div>
                  <div className="rounded-xl border border-line bg-paper/60 px-3 py-2.5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.11em] text-muted">Узлов и групп на плане</p>
                    <p className="mt-1 font-mono text-[15px] font-bold leading-none text-ink">{pointCount}</p>
                  </div>
                  <div className="rounded-xl border border-line bg-paper/60 px-3 py-2.5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.11em] text-muted">Инженерия</p>
                    <p className="mt-1 font-mono text-[13px] font-bold leading-none text-ink">
                      {comfort ? "Rehau + Neptun" : "PPR + IEK"}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-end justify-between gap-3 rounded-2xl border border-accent/25 bg-accent-soft p-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-accent-dark">Стоимость работ</p>
                    <p className="mt-1.5 font-mono text-[28px] font-bold leading-none text-accent-dark sm:text-[32px]" aria-live="polite">
                      {formatNumber(perM2)} ₽
                      <span className="ml-1.5 font-sans text-[13px] font-semibold tracking-normal text-muted">/ м²</span>
                    </p>
                    <p className="mt-2 text-[12px] text-muted">
                      {classId === "designer" ? "Дизайнерский под ключ" : repairClass.name} + пакет «{engineering.name}»
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-muted">За квартиру {PREVIEW_AREA} м²</p>
                    <p className="mt-1.5 font-mono text-[18px] font-bold leading-none text-ink sm:text-[20px]">
                      {formatPrice(total)}
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] text-muted">≈ {formatPrice(total / PREVIEW_AREA)} / м²</p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="flex items-center gap-2 text-[13px] font-bold text-ink">
                      <Wrench className="h-4 w-4 text-accent" aria-hidden="true" />
                      Что входит в работы
                    </h4>
                    <span className="font-mono text-[11px] text-muted">6 блоков</span>
                  </div>
                  <ul className="mt-2.5 grid gap-x-4 gap-y-0 sm:grid-cols-2">
                    {works.map((work) => (
                      <li key={work.name} className="flex gap-2.5 border-b border-line/60 py-2.5 last:border-0 sm:[&:nth-last-child(2)]:border-0">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={3} aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="text-[12.5px] font-semibold leading-snug text-ink">{work.name}</p>
                          <p className="mt-0.5 text-[11.5px] leading-snug text-muted">{work.detail}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={cn("mt-4 rounded-2xl border p-4", tone.wrapper)}>
                  <p className={cn("flex items-start gap-2 text-[13px] font-bold leading-snug", tone.title)}>
                    <tone.icon className={cn("mt-0.5 h-4 w-4 shrink-0", tone.iconClass)} aria-hidden="true" />
                    Рекомендация инженера: {recommendation.title}
                  </p>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-ink/80">{recommendation.text}</p>
                </div>

                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[12px] leading-relaxed text-muted">
                    Понравилась комплектация? Инженер посчитает её под вашу квартиру после замера.
                  </p>
                  <Button size="sm" variant="dark" iconRight={ArrowRight} onClick={onCallEngineer} className="shrink-0">
                    Обсудить с инженером
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12.5px] text-muted">
            <span className="inline-flex items-center gap-2">
              <Cable className="h-4 w-4 text-accent" aria-hidden="true" />
              Кабель ВВГнг-LS ГОСТ, щиты ABB/IEK
            </span>
            <span className="inline-flex items-center gap-2">
              <Droplets className="h-4 w-4 text-accent" aria-hidden="true" />
              Коллекторная разводка Rehau, опрессовка труб
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
              Защита от протечек Neptun
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
