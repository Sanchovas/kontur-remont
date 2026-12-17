import { useState } from "react";
import { ArrowRight, Check, ClipboardCheck, FileText, Hammer, KeyRound, Ruler } from "lucide-react";
import { cn } from "../lib/utils";
import Reveal, { SectionHeading } from "./Reveal";
import { Button } from "./ui";

const STEPS = [
  {
    id: "measure",
    number: "01",
    icon: Ruler,
    title: "Выезд инженера и лазерный замер",
    meta: "Бесплатно • 24 часа",
    short: "Приезжаем в удобное время по Москве и МО",
    description:
      "Инженер-сметчик приезжает в удобное время, включая выходные, и снимает лазерным дальномером геометрию всех помещений. На месте обсуждаем планировку, уровень отделки и инженерию.",
    points: [
      "Проверяем геометрию стен, стяжку, электрику, вентиляцию и стояки",
      "Фиксируем пожелания к планировке, хранению и сценариям света",
      "На месте называем вилку бюджета и реальный срок работ",
      "Выезд по Москве и МО — 0 ₽ и ни к чему не обязывает",
    ],
    result: "Замерочный план и предварительная вилка бюджета",
  },
  {
    id: "estimate",
    number: "02",
    icon: FileText,
    title: "Детальная смета и договор",
    meta: "48 часов",
    short: "Считаем каждую позицию и фиксируем цену",
    description:
      "В течение двух дней готовим подробную смету по четырём разделам: черновые работы, инженерия, чистовая отделка и черновые материалы. Каждая строка — с объёмом, материалом и ценой.",
    points: [
      "Считаем работы, инженерию, отделку и черновые материалы отдельными блоками",
      "Фиксируем стоимость и срок в договоре — без доплат в процессе",
      "Составляем график платежей по этапам: аванс за работы не берём",
      "Согласуем поставщиков, даты поставки и старт работ",
    ],
    result: "Смета до рубля и договор с приложениями",
  },
  {
    id: "works",
    number: "03",
    icon: Hammer,
    title: "Черновые, инженерные и чистовые работы",
    meta: "Оплата по этапам",
    short: "Каждый этап — приёмка по чек-листу и видеоотчёт",
    description:
      "Работаем по графику: сначала черновой цикл и скрытая инженерия, затем чистовая отделка. После каждого этапа вы получаете видеоотчёт и принимаете результат по чек-листу до оплаты.",
    points: [
      "Черновой цикл: демонтаж, стяжка, штукатурка по маякам, гидроизоляция",
      "Инженерия: щиты ABB/IEK, коллекторная разводка, опрессовка, тёплый пол",
      "Чистовая отделка: плитка, покраска, полы, двери, свет, сантехника",
      "Видеоотчёты 2 раза в неделю и приёмка каждого этапа по чек-листу",
    ],
    result: "Каждый этап оплачивается после подписания акта приёмки",
  },
  {
    id: "handover",
    number: "04",
    icon: KeyRound,
    title: "Клининг и сдача объекта по чек-листу",
    meta: "48 пунктов приёмки",
    short: "Передаём чистую квартиру и гарантию на 3 года",
    description:
      "Финальная уборка, вывоз остатков материалов и приёмка по чек-листу из 48 пунктов. Все замечания устраняем до подписания финального акта — вы получаете готовую квартиру без «хвостов».",
    points: [
      "Финальный клининг и вывоз остатков материалов и упаковки",
      "Проверяем 48 пунктов: геометрия, уклоны, розетки, двери, сантехника",
      "Устраняем замечания до подписания финального акта",
      "Передаём паспорта техники, схемы разводки и гарантийный талон на 3 года",
    ],
    result: "Ключи, чистый объект и гарантия 3 года по договору",
  },
];

export default function Stages({ onCallEngineer }) {
  const [activeId, setActiveId] = useState(STEPS[0].id);
  const activeIndex = Math.max(
    0,
    STEPS.findIndex((item) => item.id === activeId)
  );
  const active = STEPS[activeIndex] ?? STEPS[0];

  return (
    <section id="steps" className="relative border-b border-line bg-paper-deep">
      <div className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Этапы работы"
              title="4 шага от замера до сдачи ключей"
              subtitle="Прозрачный процесс без скрытых платежей: вы всегда знаете, что происходит на объекте сегодня и что будет на следующем шаге."
            />
          </Reveal>
          <Reveal delay={80} className="shrink-0">
            <Button href="#engineer" iconRight={ArrowRight} className="w-full sm:w-auto">
              Записаться на бесплатный замер
            </Button>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:gap-6">
          {/* Список шагов */}
          <Reveal>
            <ol className="space-y-2.5">
              {STEPS.map((step, index) => {
                const isActive = step.id === activeId;
                return (
                  <li key={step.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(step.id)}
                      aria-expanded={isActive}
                      aria-controls="stage-detail"
                      className={cn(
                        "group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:ring-4 focus-visible:ring-accent/20 sm:gap-5 sm:p-5",
                        isActive
                          ? "border-accent bg-card shadow-lift ring-2 ring-accent/12"
                          : "border-line bg-card/65 hover:border-ink/20 hover:bg-card hover:shadow-soft"
                      )}
                    >
                      <span
                        className={cn(
                          "grid h-12 w-12 shrink-0 place-items-center rounded-2xl border font-mono text-[15px] font-bold transition-colors sm:h-14 sm:w-14",
                          isActive
                            ? "border-accent bg-accent text-white"
                            : "border-line bg-paper text-muted group-hover:border-ink/20 group-hover:text-ink"
                        )}
                      >
                        {step.number}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-extrabold leading-snug text-ink sm:text-[16.5px]">
                          {step.title}
                        </span>
                        <span className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-accent-dark">
                            {step.meta}
                          </span>
                          <span className="hidden text-[12px] text-muted sm:inline">• {step.short}</span>
                        </span>
                      </span>

                      <span
                        className={cn(
                          "hidden h-9 w-9 shrink-0 place-items-center rounded-full border transition-all sm:grid",
                          isActive
                            ? "border-accent bg-accent-soft text-accent-dark"
                            : "border-line bg-card text-muted group-hover:border-ink/20 group-hover:text-ink"
                        )}
                        aria-hidden="true"
                      >
                        <step.icon className="h-4 w-4" />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="mt-5 hidden items-center gap-3 rounded-2xl border border-line bg-card/60 px-4 py-3.5 lg:flex">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                Этап {activeIndex + 1} из 4
              </span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-line" aria-hidden="true">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-accent to-ochre transition-all duration-500"
                  style={{ width: `${((activeIndex + 1) / STEPS.length) * 100}%` }}
                />
              </span>
              <span className="font-mono text-[11px] font-semibold text-accent-dark">{active.meta}</span>
            </div>
          </Reveal>

          {/* Детали выбранного шага */}
          <Reveal delay={100}>
            <div
              id="stage-detail"
              role="region"
              aria-live="polite"
              aria-label={`Шаг ${active.number}: ${active.title}`}
              key={active.id}
              className="relative h-full animate-card overflow-hidden rounded-3xl border border-line bg-card p-5 shadow-lift sm:p-7"
            >
              <span
                className="pointer-events-none absolute -right-3 -top-7 select-none font-mono text-[120px] font-bold leading-none text-ink/[0.05] sm:text-[150px]"
                aria-hidden="true"
              >
                {active.number}
              </span>

              <div className="relative">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent-soft text-accent-dark">
                    <active.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-accent-dark">
                      Шаг {active.number} • {active.meta}
                    </p>
                    <h3 className="mt-1 text-[20px] leading-tight sm:text-[24px]">{active.title}</h3>
                  </div>
                </div>

                <p className="mt-4 text-[14px] leading-relaxed text-muted">{active.description}</p>

                <h4 className="mt-6 text-[11px] font-bold uppercase tracking-[0.15em] text-muted">Что происходит</h4>
                <ul className="mt-3 space-y-2.5">
                  {active.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[13.5px] leading-snug text-ink/90">
                      <span
                        className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-dark"
                        aria-hidden="true"
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-ochre/40 bg-ochre-soft/70 p-4">
                  <ClipboardCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-ochre-dark" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-ochre-dark">Результат этапа</p>
                    <p className="mt-1 text-[13.5px] font-semibold leading-snug text-ink">{active.result}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[12px] leading-relaxed text-muted">
                    Остались вопросы по этапу? Инженер ответит и посчитает сроки под вашу квартиру.
                  </p>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveId(STEPS[Math.max(0, activeIndex - 1)].id)}
                      disabled={activeIndex === 0}
                      className="rounded-xl border border-line px-3 py-2 text-[12.5px] font-semibold text-ink transition-colors hover:bg-paper-deep disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      ← Назад
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveId(STEPS[Math.min(STEPS.length - 1, activeIndex + 1)].id)}
                      disabled={activeIndex === STEPS.length - 1}
                      className="rounded-xl border border-line px-3 py-2 text-[12.5px] font-semibold text-ink transition-colors hover:bg-paper-deep disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Далее →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <p className="mt-6 text-[12.5px] leading-relaxed text-muted">
            Нужна консультация по вашему объекту?{" "}
            <button
              type="button"
              onClick={onCallEngineer}
              className="font-semibold text-accent-dark underline-offset-4 transition hover:underline"
            >
              Вызовите инженера
            </button>{" "}
            — выезд бесплатный, решение принимать вам.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
