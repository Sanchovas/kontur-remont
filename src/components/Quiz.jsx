import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  Calculator,
  Check,
  ChevronDown,
  CircleCheck,
  Hammer,
  Package,
  Phone,
  RotateCcw,
  Ruler,
  Send,
  ShowerHead,
  Sparkles,
  Timer,
  TrendingUp,
  User,
  Wallet,
} from "lucide-react";
import {
  AREA_MAX,
  AREA_MIN,
  BATHROOM_OPTIONS,
  HOUSING_TYPES,
  OPTIONS,
  QUIZ_AREA_PRESETS,
  QUIZ_DEFAULTS,
  QUIZ_STEP_TITLES,
  TARIFFS,
  calculateEstimate,
} from "../data/quiz";
import { cn, formatNumber, formatPrice, isValidName, isValidPhone, submitLead } from "../lib/utils";
import HousingIcon from "./HousingIcon";
import Reveal, { SectionHeading } from "./Reveal";
import { Badge, Button, Spinner } from "./ui";
import { Field, FormError, ContactPicker, PhoneInput, TextInput, getContactHint } from "./fields";
import { getMessengerName } from "./BrandIcons";

function OptionCard({ active, onClick, children, className, role = "radio" }) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={active}
      onClick={onClick}
      className={cn(
        "relative flex h-full w-full flex-col rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:ring-4 focus-visible:ring-accent/20",
        active
          ? "border-accent bg-accent-soft/55 shadow-soft ring-2 ring-accent/15"
          : "border-line bg-card hover:border-ink/25 hover:shadow-soft",
        className
      )}
    >
      {active ? (
        <span
          className="absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full bg-accent text-white"
          aria-hidden="true"
        >
          <Check className="h-3 w-3" strokeWidth={3} />
        </span>
      ) : null}
      {children}
    </button>
  );
}

const STEP_ICONS = [Calculator, Ruler, Sparkles, Send];

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [housingId, setHousingId] = useState(QUIZ_DEFAULTS.housingId);
  const [area, setArea] = useState(QUIZ_DEFAULTS.area);
  const [bathrooms, setBathrooms] = useState(QUIZ_DEFAULTS.bathrooms);
  const [tariffId, setTariffId] = useState(QUIZ_DEFAULTS.tariffId);
  const [options, setOptions] = useState(QUIZ_DEFAULTS.options);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [channel, setChannel] = useState("telegram");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [maxStep, setMaxStep] = useState(0);

  const cardRef = useRef(null);
  const mounted = useRef(false);

  const result = useMemo(
    () => calculateEstimate({ housingId, area, bathrooms, tariffId, options }),
    [housingId, area, bathrooms, tariffId, options]
  );

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    const node = cardRef.current;
    if (!node) return;
    if (node.getBoundingClientRect().top < 0) {
      node.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [step, status]);

  const goTo = (next) => {
    const target = Math.max(0, Math.min(3, next));
    setStep(target);
    setMaxStep((prev) => Math.max(prev, target));
  };

  const toggleOption = (id) => {
    setOptions((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const reset = () => {
    setStep(0);
    setMaxStep(0);
    setHousingId(QUIZ_DEFAULTS.housingId);
    setArea(QUIZ_DEFAULTS.area);
    setBathrooms(QUIZ_DEFAULTS.bathrooms);
    setTariffId(QUIZ_DEFAULTS.tariffId);
    setOptions(QUIZ_DEFAULTS.options);
    setName("");
    setPhone("");
    setChannel("telegram");
    setErrors({});
    setStatus("idle");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (step < 3) {
      goTo(step + 1);
      return;
    }

    const nextErrors = {};
    if (!isValidName(name)) nextErrors.name = "Укажите имя, чтобы инженер знал, как к вам обращаться";
    if (!isValidPhone(phone)) nextErrors.phone = "Введите номер полностью: +7 (___) ___-__-__";

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setStatus("sending");
    try {
      await submitLead({
        source: "Калькулятор сметы",
        name: name.trim(),
        phone,
        channel,
        parameters: {
          housing: result.housing.name,
          area: `${result.area} м²`,
          bathrooms: bathrooms === 2 ? "2 санузла" : "1 санузел",
          tariff: result.tariff.name,
          options: result.options.length ? result.options.map((option) => option.name) : ["без дополнительных опций"],
        },
        estimate: {
          works: result.works,
          materials: result.materials,
          total: result.total,
          perM2: result.perM2,
          days: result.days,
        },
      });
      setStatus("sent");
      setErrors({});
    } catch (error) {
      setStatus("idle");
      setErrors({ form: "Не удалось отправить расчёт. Попробуйте ещё раз или позвоните: +7 (495) 000-00-00." });
    }
  };

  const progress = status === "sent" ? 100 : ((step + 1) / 4) * 100;
  const areaFill = `${((area - AREA_MIN) / (AREA_MAX - AREA_MIN)) * 100}%`;
  const worksShare = result.total ? Math.round((result.works / result.total) * 100) : 0;
  const summaryChips = [
    result.housing.name,
    `${result.area} м²`,
    bathrooms === 2 ? "2 санузла" : "1 санузел",
    `${result.tariff.name} тариф`,
    ...result.options.map((option) => option.name),
  ];

  return (
    <section id="calculator" className="relative overflow-hidden border-b border-line bg-ink text-paper">
      <div className="blueprint-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 top-10 h-[420px] w-[420px] rounded-full bg-accent/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-20 h-[380px] w-[380px] rounded-full bg-ochre/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="Калькулятор сметы"
              title="Рассчитайте смету за 1 минуту"
              subtitle="Ответьте на четыре вопроса о квартире и выберите, куда отправить расчёт. Калькулятор считает по тем же ставкам, что и конфигуратор, — без «средних цен по рынку»."
            />
          </Reveal>
          <Reveal delay={80} className="shrink-0">
            <div className="flex flex-wrap gap-2">
              <Badge tone="dark" icon={Timer}>
                Средний расчёт — 47 секунд
              </Badge>
              <Badge tone="dark" icon={Check}>
                Точность ориентира ±7%
              </Badge>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div
            ref={cardRef}
            className="mx-auto mt-10 max-w-5xl scroll-mt-24 overflow-hidden rounded-[30px] border border-paper/10 bg-card text-ink shadow-lift"
          >
            {/* ------------------------------ Шапка ------------------------------ */}
            <div className="border-b border-line bg-paper/70 px-5 py-5 sm:px-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11.5px] font-bold uppercase tracking-[0.14em] text-accent-dark">
                    {status === "sent" ? "Готово" : `Шаг ${step + 1} из 4`}
                  </span>
                  <span className="h-4 w-px bg-line-strong" aria-hidden="true" />
                  <p className="text-[14px] font-bold text-ink" aria-live="polite">
                    {status === "sent" ? "Смета отправлена" : QUIZ_STEP_TITLES[step]}
                  </p>
                </div>

                {status !== "sent" ? (
                  <ol className="hidden items-center gap-1.5 sm:flex" aria-label="Шаги калькулятора">
                    {QUIZ_STEP_TITLES.map((title, index) => {
                      const Icon = STEP_ICONS[index];
                      const done = index < step;
                      const current = index === step;
                      const reachable = index <= maxStep;
                      return (
                        <li key={title}>
                          <button
                            type="button"
                            onClick={() => reachable && goTo(index)}
                            disabled={!reachable}
                            aria-current={current ? "step" : undefined}
                            aria-label={`Шаг ${index + 1}: ${title}`}
                            title={title}
                            className={cn(
                              "grid h-8 w-8 place-items-center rounded-full border text-[11px] transition-all",
                              current
                                ? "border-accent bg-accent text-white shadow-[0_8px_18px_-10px_rgba(185,82,44,0.9)]"
                                : done
                                  ? "border-accent/30 bg-accent-soft text-accent-dark hover:border-accent"
                                  : reachable
                                    ? "border-line bg-card text-muted hover:border-ink/25"
                                    : "cursor-not-allowed border-line bg-card/60 text-muted/45"
                            )}
                          >
                            {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : <Icon className="h-3.5 w-3.5" />}
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                ) : null}
              </div>
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent to-ochre transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {status === "sent" ? (
              /* --------------------------- Успех --------------------------- */
              <div className="animate-pop px-5 py-8 text-center sm:px-10 sm:py-12">
                <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-accent-soft">
                  <CircleCheck className="h-10 w-10 text-accent" strokeWidth={2} aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-3xl">Смета сформирована и отправлена!</h3>
                <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
                  {name.trim() || "Друг"},{" "}
                  {channel === "phone"
                    ? "инженер «КОНТУР // РЕМОНТ» позвонит в течение 15 минут в рабочее время, уточнит детали и согласует удобное время бесплатного замера."
                    : `расчёт отправлен в ${getMessengerName(channel)}. Инженер напишет в течение 15 минут в рабочее время, уточнит детали и согласует удобное время бесплатного замера.`}
                </p>

                <div className="mx-auto mt-7 max-w-xl rounded-3xl border border-accent/25 bg-accent-soft p-5 text-left sm:p-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent-dark">
                    Ваш ориентир по смете
                  </p>
                  <p className="mt-2 font-mono text-[30px] font-bold leading-none text-accent-dark sm:text-[36px]">
                    {formatPrice(result.total)}
                  </p>
                  <div className="mt-4 grid gap-2 sm:grid-cols-3">
                    {[
                      ["Работы", formatPrice(result.works)],
                      ["Черновые материалы", formatPrice(result.materials)],
                      ["Срок", `${result.days} раб. дней`],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-xl border border-accent/15 bg-card/75 px-3 py-2.5">
                        <p className="text-[10.5px] font-bold uppercase tracking-[0.11em] text-muted">{label}</p>
                        <p className="mt-1 font-mono text-[13px] font-bold leading-tight text-ink">{value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {summaryChips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-lg border border-accent/20 bg-card/70 px-2.5 py-1 font-mono text-[11.5px] text-accent-dark"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Button variant="secondary" icon={RotateCcw} onClick={reset}>
                    Пройти расчёт заново
                  </Button>
                  <Button href="#engineer" iconRight={ArrowRight} onClick={reset}>
                    Вызвать инженера на замер
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className={cn("grid", step < 3 && "lg:grid-cols-[1.22fr_0.78fr]")}>
                  {/* ------------------------- Основная часть ------------------------- */}
                  <div className="p-5 sm:p-7">
                    {/* ---------------------------- Шаг 1 ---------------------------- */}
                    {step === 0 ? (
                      <div key="step-1" className="step-enter">
                        <p className="text-[14px] leading-relaxed text-muted">
                          От типа жилья зависит объём черновых работ: в бетоне нужны стяжка и штукатурка, в White Box —
                          только выравнивание, а во вторичке добавляется демонтаж.
                        </p>
                        <div className="mt-5 grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Тип жилья">
                          {HOUSING_TYPES.map((housing) => (
                            <OptionCard
                              key={housing.id}
                              active={housing.id === housingId}
                              onClick={() => setHousingId(housing.id)}
                              className="min-h-[168px]"
                            >
                              <HousingIcon type={housing.id} className="h-16 w-[96px]" />
                              <span className="mt-3 block text-[14.5px] font-bold leading-snug text-ink">{housing.name}</span>
                              <span className="mt-1.5 block text-[12px] leading-snug text-muted">{housing.hint}</span>
                            </OptionCard>
                          ))}
                        </div>

                        <p className="mt-4 flex items-start gap-2.5 rounded-xl border border-line bg-paper/60 px-4 py-3 text-[12.5px] leading-relaxed text-muted">
                          <Calculator className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                          Не уверены в типе? Выберите ближайший вариант — инженер уточнит на замере, и смета не изменится
                          после подписания договора.
                        </p>
                      </div>
                    ) : null}

                    {/* ---------------------------- Шаг 2 ---------------------------- */}
                    {step === 1 ? (
                      <div key="step-2" className="step-enter">
                        <div className="rounded-2xl border border-line bg-paper/60 p-5">
                          <div className="flex items-end justify-between gap-4">
                            <div>
                              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">Площадь квартиры</p>
                              <p className="mt-1.5 font-mono text-[36px] font-bold leading-none text-ink sm:text-[42px]">
                                {area} <span className="text-[20px] text-muted">м²</span>
                              </p>
                            </div>
                            <p className="pb-1 text-right font-mono text-[12px] text-muted">
                              {AREA_MIN} м² — {AREA_MAX} м²
                              <span className="mt-1 block text-[11px]">шаг 1 м²</span>
                            </p>
                          </div>

                          <input
                            type="range"
                            className="range-input mt-6"
                            min={AREA_MIN}
                            max={AREA_MAX}
                            step={1}
                            value={area}
                            onChange={(event) => setArea(Number(event.target.value))}
                            style={{ "--fill": areaFill }}
                            aria-label="Площадь квартиры в квадратных метрах"
                            aria-valuetext={`${area} квадратных метров`}
                          />
                          <div className="mt-2.5 flex justify-between font-mono text-[11px] text-muted">
                            <span>{AREA_MIN} м²</span>
                            <span>90 м²</span>
                            <span>{AREA_MAX} м²</span>
                          </div>

                          <div className="mt-5">
                            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">Быстрый выбор</p>
                            <div className="mt-2.5 flex flex-wrap gap-2">
                              {QUIZ_AREA_PRESETS.map((preset) => {
                                const active = area === preset.area;
                                return (
                                  <button
                                    key={preset.label}
                                    type="button"
                                    onClick={() => setArea(preset.area)}
                                    aria-pressed={active}
                                    className={cn(
                                      "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-[12.5px] font-semibold transition-all focus-visible:ring-4 focus-visible:ring-accent/20",
                                      active
                                        ? "border-accent bg-accent-soft text-accent-dark"
                                        : "border-line bg-card text-muted hover:border-ink/25 hover:text-ink"
                                    )}
                                  >
                                    {preset.label}
                                    <span className="font-mono text-[11.5px] opacity-75">{preset.area} м²</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        <div className="mt-6">
                          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">Санузлы</p>
                          <div className="mt-3 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Количество санузлов">
                            {BATHROOM_OPTIONS.map((option) => (
                              <OptionCard
                                key={option.value}
                                active={bathrooms === option.value}
                                onClick={() => setBathrooms(option.value)}
                              >
                                <span className="flex items-center gap-3 pr-7">
                                  <span
                                    className={cn(
                                      "grid h-10 w-10 shrink-0 place-items-center rounded-xl border",
                                      bathrooms === option.value
                                        ? "border-accent/25 bg-accent-soft text-accent-dark"
                                        : "border-line bg-paper text-muted"
                                    )}
                                  >
                                    {option.value === 1 ? (
                                      <Bath className="h-[18px] w-[18px]" aria-hidden="true" />
                                    ) : (
                                      <ShowerHead className="h-[18px] w-[18px]" aria-hidden="true" />
                                    )}
                                  </span>
                                  <span className="text-[15px] font-bold text-ink">{option.label}</span>
                                </span>
                                <span className="mt-2.5 block text-[12.5px] leading-snug text-muted">{option.hint}</span>
                              </OptionCard>
                            ))}
                          </div>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 rounded-xl border border-line bg-card px-4 py-3 font-mono text-[11.5px] text-muted">
                          <span>
                            Работы: <span className="font-semibold text-ink">{formatPrice(result.works)}</span>
                          </span>
                          <span>
                            Материалы: <span className="font-semibold text-ink">{formatPrice(result.materials)}</span>
                          </span>
                          <span>
                            Срок: <span className="font-semibold text-ink">{result.days} раб. дней</span>
                          </span>
                        </div>
                      </div>
                    ) : null}

                    {/* ---------------------------- Шаг 3 ---------------------------- */}
                    {step === 2 ? (
                      <div key="step-3" className="step-enter">
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">Уровень ремонта</p>
                          <div className="mt-3 space-y-3" role="radiogroup" aria-label="Тариф ремонта">
                            {TARIFFS.map((tariff) => (
                              <OptionCard
                                key={tariff.id}
                                active={tariff.id === tariffId}
                                onClick={() => setTariffId(tariff.id)}
                              >
                                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pr-8">
                                  <span className="text-[15px] font-bold text-ink">{tariff.name}</span>
                                  <span className="font-mono text-[13px] font-bold text-accent-dark">
                                    от {formatNumber(tariff.pricePerM2)} ₽/м²
                                  </span>
                                </div>
                                <span className="mt-1.5 block text-[12.5px] leading-relaxed text-muted">{tariff.hint}</span>
                              </OptionCard>
                            ))}
                          </div>
                        </div>

                        <div className="mt-7">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                              Дополнительные опции
                            </p>
                            <p className="text-[11.5px] text-muted">можно выбрать несколько</p>
                          </div>
                          <div className="mt-3 space-y-2.5" role="group" aria-label="Дополнительные опции">
                            {OPTIONS.map((option) => {
                              const active = options.includes(option.id);
                              return (
                                <button
                                  key={option.id}
                                  type="button"
                                  role="checkbox"
                                  aria-checked={active}
                                  onClick={() => toggleOption(option.id)}
                                  className={cn(
                                    "flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:ring-4 focus-visible:ring-accent/20",
                                    active
                                      ? "border-accent bg-accent-soft/55 shadow-soft ring-2 ring-accent/15"
                                      : "border-line bg-card hover:border-ink/25 hover:shadow-soft"
                                  )}
                                >
                                  <span
                                    className={cn(
                                      "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition",
                                      active ? "border-accent bg-accent text-white" : "border-line-strong bg-card text-transparent"
                                    )}
                                    aria-hidden="true"
                                  >
                                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                                      <span className="text-[14px] font-bold leading-snug text-ink">{option.name}</span>
                                      <span className="whitespace-nowrap font-mono text-[12px] font-semibold text-accent-dark">
                                        {option.priceLabel}
                                      </span>
                                    </span>
                                    <span className="mt-1 block text-[12px] leading-relaxed text-muted">{option.hint}</span>
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    ) : null}

                    {/* ---------------------------- Шаг 4 ---------------------------- */}
                    {step === 3 ? (
                      <div key="step-4" className="step-enter">
                        <div className="rounded-3xl border border-accent/25 bg-accent-soft p-5 sm:p-6">
                          <div className="flex items-center gap-2">
                            <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent-dark">
                              Ориентировочная стоимость ремонта
                            </p>
                          </div>
                          <p
                            key={result.total}
                            className="mt-3 animate-price font-mono text-[32px] font-bold leading-none text-accent-dark sm:text-[40px]"
                            aria-live="polite"
                          >
                            {formatPrice(result.total)}
                          </p>
                          <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted">
                            {result.area} м², {result.tariff.name.toLowerCase()} тариф, {result.housing.name.toLowerCase()}.
                            Примерно <span className="font-mono font-semibold text-ink">{formatNumber(result.perM2)} ₽/м²</span>{" "}
                            с работами и черновыми материалами.
                          </p>

                          <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                            <div className="rounded-2xl border border-accent/15 bg-card/80 p-3.5">
                              <p className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.11em] text-muted">
                                <Hammer className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                                Работы
                              </p>
                              <p className="mt-1.5 font-mono text-[17px] font-bold leading-none text-ink">
                                {formatPrice(result.works)}
                              </p>
                            </div>
                            <div className="rounded-2xl border border-accent/15 bg-card/80 p-3.5">
                              <p className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.11em] text-muted">
                                <Package className="h-3.5 w-3.5 text-ochre-dark" aria-hidden="true" />
                                Черновые материалы
                              </p>
                              <p className="mt-1.5 font-mono text-[17px] font-bold leading-none text-ink">
                                {formatPrice(result.materials)}
                              </p>
                            </div>
                            <div className="rounded-2xl border border-accent/15 bg-card/80 p-3.5">
                              <p className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.11em] text-muted">
                                <Timer className="h-3.5 w-3.5 text-accent-dark" aria-hidden="true" />
                                Срок работ
                              </p>
                              <p className="mt-1.5 font-mono text-[17px] font-bold leading-none text-ink">
                                {result.days} раб. дней
                              </p>
                            </div>
                          </div>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {summaryChips.map((chip) => (
                              <span
                                key={chip}
                                className="rounded-lg border border-accent/20 bg-card/70 px-2.5 py-1 font-mono text-[11.5px] text-accent-dark"
                              >
                                {chip}
                              </span>
                            ))}
                          </div>
                        </div>

                        <details className="group mt-3 rounded-2xl border border-line bg-card">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-[13px] font-semibold text-ink transition-colors hover:bg-paper/60">
                            <span>Как сложилась сумма</span>
                            <ChevronDown
                              className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180"
                              aria-hidden="true"
                            />
                          </summary>
                          <div className="grid gap-5 border-t border-line px-4 py-4 sm:grid-cols-2">
                            <div>
                              <p className="text-[10.5px] font-bold uppercase tracking-[0.13em] text-muted">
                                Работы и опции
                              </p>
                              <ul className="mt-2.5 space-y-2">
                                {result.workLines.map((line) => (
                                  <li key={line.label} className="flex items-start justify-between gap-3 text-[12px] leading-snug">
                                    <span className="text-muted">{line.label}</span>
                                    <span className="shrink-0 font-mono font-semibold text-ink">
                                      {formatNumber(line.value)} ₽
                                    </span>
                                  </li>
                                ))}
                              </ul>
                              <p className="mt-3 flex items-center justify-between border-t border-line pt-2.5 text-[12.5px] font-bold text-ink">
                                <span>Итого работы</span>
                                <span className="font-mono">{formatPrice(result.works)}</span>
                              </p>
                            </div>
                            <div>
                              <p className="text-[10.5px] font-bold uppercase tracking-[0.13em] text-muted">
                                Черновые материалы
                              </p>
                              <ul className="mt-2.5 space-y-2">
                                {result.materialLines.map((line) => (
                                  <li key={line.label} className="flex items-start justify-between gap-3 text-[12px] leading-snug">
                                    <span className="text-muted">{line.label}</span>
                                    <span className="shrink-0 font-mono font-semibold text-ink">
                                      {formatNumber(line.value)} ₽
                                    </span>
                                  </li>
                                ))}
                              </ul>
                              <p className="mt-3 flex items-center justify-between border-t border-line pt-2.5 text-[12.5px] font-bold text-ink">
                                <span>Итого материалы</span>
                                <span className="font-mono">{formatPrice(result.materials)}</span>
                              </p>
                            </div>
                            <p className="text-[11.5px] leading-relaxed text-muted sm:col-span-2">
                              Срок: ({result.area} м² × {String(result.tariff.daysPerM2).replace(".", ",")} дн./м² +{" "}
                              {result.tariff.fixedDays} дн. на организацию) ×{" "}
                              {String(result.housing.durationCoeff).replace(".", ",")}
                              {bathrooms === 2 ? " + 7 дн. за второй санузел" : ""}
                              {result.hasDesign ? " + 5 дн. на дизайн-проект" : ""}
                              {result.hasSound ? " + 4 дн. на шумоизоляцию" : ""} = {result.days} рабочих дней. Строки округлены
                              до 1 000 ₽.
                            </p>
                          </div>
                        </details>

                        <div className="mt-6 space-y-4">
                          <Field label="Куда отправить смету" hint={getContactHint(channel)}>
                            <ContactPicker
                              value={channel}
                              onChange={setChannel}
                              ariaLabel="Куда отправить смету: Telegram, MAX или по телефону"
                            />
                          </Field>

                          <div className="grid gap-4 sm:grid-cols-2">
                            <Field label="Ваше имя" error={errors.name} htmlFor="quiz-name">
                              <TextInput
                                id="quiz-name"
                                icon={User}
                                value={name}
                                error={errors.name}
                                autoComplete="name"
                                placeholder="Например, Анна"
                                onChange={(event) => {
                                  setName(event.target.value);
                                  setErrors((prev) => ({ ...prev, name: undefined }));
                                }}
                              />
                            </Field>

                            <Field label="Телефон" error={errors.phone} htmlFor="quiz-phone">
                              <PhoneInput
                                id="quiz-phone"
                                value={phone}
                                error={errors.phone}
                                onChange={(value) => {
                                  setPhone(value);
                                  setErrors((prev) => ({ ...prev, phone: undefined }));
                                }}
                              />
                            </Field>
                          </div>

                          <FormError>{errors.form}</FormError>

                          <Button
                            type="submit"
                            size="lg"
                            className="w-full"
                            icon={status === "sending" ? undefined : channel === "phone" ? Phone : Send}
                            disabled={status === "sending"}
                          >
                            {status === "sending" ? (
                              <>
                                <Spinner /> Формируем смету…
                              </>
                            ) : channel === "phone" ? (
                              "Получить смету и консультацию по телефону"
                            ) : (
                              `Получить смету в ${getMessengerName(channel)}`
                            )}
                          </Button>

                          <p className="text-center text-[11.5px] leading-relaxed text-muted">
                            {channel === "phone"
                              ? "Перезвоним один раз в течение 15 минут в рабочее время, чтобы согласовать время замера. Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных."
                              : "Инженер напишет в мессенджер без спама и навязчивых звонков, чтобы согласовать время замера. Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных."}
                          </p>
                        </div>
                      </div>
                    ) : null}

                    {/* --------------------------- Навигация -------------------------- */}
                    {step < 3 ? (
                      <div className="mt-7 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                        <button
                          type="button"
                          onClick={() => goTo(step - 1)}
                          disabled={step === 0}
                          className={cn(
                            "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-[13.5px] font-semibold transition-colors focus-visible:ring-4 focus-visible:ring-accent/20",
                            step === 0 ? "cursor-not-allowed text-muted/45" : "text-ink hover:bg-paper-deep"
                          )}
                        >
                          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                          Назад
                        </button>

                        <div className="flex items-center gap-3">
                          <span className="hidden font-mono text-[12px] text-muted md:inline">
                            {QUIZ_STEP_TITLES[step]} → {QUIZ_STEP_TITLES[step + 1]}
                          </span>
                          <Button
                            size="md"
                            onClick={() => goTo(step + 1)}
                            iconRight={ArrowRight}
                            className="flex-1 sm:flex-none"
                          >
                            {step === 2 ? "Показать расчёт" : "Далее"}
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-6 border-t border-line pt-5">
                        <button
                          type="button"
                          onClick={() => goTo(2)}
                          className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-[13.5px] font-semibold text-ink transition-colors hover:bg-paper-deep focus-visible:ring-4 focus-visible:ring-accent/20"
                        >
                          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                          Назад к параметрам
                        </button>
                      </div>
                    )}
                  </div>

                  {/* ------------------------- Сводка справа ------------------------- */}
                  {step < 3 ? (
                  <aside className="border-t border-line bg-paper/70 p-5 sm:p-7 lg:border-l lg:border-t-0">
                    <div className="lg:sticky lg:top-24">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-[14.5px] font-bold leading-none text-ink">Предварительный расчёт</h3>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-muted">
                          <span className="animate-live-dot h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                          live
                        </span>
                      </div>

                      <p className="mt-4 text-[10.5px] font-bold uppercase tracking-[0.13em] text-muted">Итого под ключ</p>
                      <p
                        key={`${result.total}-${result.area}`}
                        className="mt-1.5 animate-price font-mono text-[28px] font-bold leading-none text-accent-dark sm:text-[32px]"
                      >
                        {formatPrice(result.total)}
                      </p>
                      <p className="mt-2 text-[12px] text-muted">
                        ≈ <span className="font-mono font-semibold text-ink">{formatNumber(result.perM2)} ₽/м²</span> с
                        работами и черновыми материалами
                      </p>

                      <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-line" aria-hidden="true">
                        <div className="flex h-full">
                          <span className="h-full bg-accent transition-all duration-500" style={{ width: `${worksShare}%` }} />
                          <span className="h-full bg-ochre transition-all duration-500" style={{ width: `${100 - worksShare}%` }} />
                        </div>
                      </div>
                      <div className="mt-2 flex items-center justify-between font-mono text-[10.5px] text-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-sm bg-accent" aria-hidden="true" />
                          Работы {worksShare}%
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-sm bg-ochre" aria-hidden="true" />
                          Материалы {100 - worksShare}%
                        </span>
                      </div>

                      <dl className="mt-4 divide-y divide-line/70 border-y border-line">
                        <div className="flex items-center justify-between gap-4 py-3">
                          <dt className="flex items-center gap-2 text-[13px] text-muted">
                            <Hammer className="h-4 w-4 text-accent" aria-hidden="true" />
                            Работы
                          </dt>
                          <dd className="font-mono text-[13px] font-semibold text-ink">{formatPrice(result.works)}</dd>
                        </div>
                        <div className="flex items-center justify-between gap-4 py-3">
                          <dt className="flex items-center gap-2 text-[13px] text-muted">
                            <Package className="h-4 w-4 text-ochre-dark" aria-hidden="true" />
                            Черновые материалы
                          </dt>
                          <dd className="font-mono text-[13px] font-semibold text-ink">{formatPrice(result.materials)}</dd>
                        </div>
                        <div className="flex items-center justify-between gap-4 py-3">
                          <dt className="flex items-center gap-2 text-[13px] text-muted">
                            <Timer className="h-4 w-4 text-accent-dark" aria-hidden="true" />
                            Срок работ
                          </dt>
                          <dd className="font-mono text-[13px] font-semibold text-ink">{result.days} раб. дней</dd>
                        </div>
                        <div className="flex items-center justify-between gap-4 py-3">
                          <dt className="flex items-center gap-2 text-[13px] text-muted">
                            <Wallet className="h-4 w-4 text-accent-dark" aria-hidden="true" />
                            Тариф
                          </dt>
                          <dd className="font-mono text-[13px] font-semibold text-ink">{result.tariff.name}</dd>
                        </div>
                      </dl>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {summaryChips.map((chip) => (
                          <span
                            key={chip}
                            className="rounded-lg border border-line bg-card px-2.5 py-1 text-[11.5px] font-medium text-muted"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 space-y-2.5 rounded-2xl border border-line bg-card p-4">
                        <p className="flex items-start gap-2.5 text-[12.5px] leading-snug text-ink/85">
                          <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                          Смета фиксируется в договоре до рубля — доплат в процессе работ нет.
                        </p>
                        <p className="flex items-start gap-2.5 text-[12.5px] leading-snug text-ink/85">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={3} aria-hidden="true" />
                          Оплата по этапам — только после приёмки акта работ.
                        </p>
                      </div>

                      <p className="mt-4 text-[11.5px] leading-relaxed text-muted">
                        Расчёт ориентировочный: точная смета — после бесплатного лазерного замера. Отклонение по итогам замера
                        — не более 7%.
                      </p>
                    </div>
                  </aside>
                  ) : null}
                </div>
              </form>
            )}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mx-auto mt-8 flex max-w-5xl flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
            <p className="text-[12.5px] leading-relaxed text-paper/60">
              Цифры совпадают с реальными сметами объектов: например, 64 м² в новостройке (бетон) в капитальном тарифе — это{" "}
              <span className="font-mono text-paper/85">1 920 000 ₽</span> за работы.
            </p>
            <div className="flex shrink-0 flex-wrap justify-center gap-2">
              <Badge tone="dark" icon={Wallet}>
                Без аванса за работы
              </Badge>
              <Badge tone="dark" icon={Timer}>
                Видеоотчёты 2 раза в неделю
              </Badge>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
