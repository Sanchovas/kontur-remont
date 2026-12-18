import { ArrowRight, ArrowUpRight, Clock, ClipboardCheck, Lock, ShieldCheck, Video, Wallet } from "lucide-react";
import { Badge, Button } from "./ui";
import Reveal from "./Reveal";
import { getProjectById } from "../data/projects";
import { formatNumber, formatPrice } from "../lib/utils";

const FACTS = [
  { icon: ShieldCheck, title: "Гарантия 3 года по договору", note: "на все виды работ" },
  { icon: Wallet, title: "Оплата без аванса за работы", note: "только по факту приёмки" },
  { icon: Video, title: "Видеоотчёты 2 раза в неделю", note: "со стройки в мессенджер" },
];

export default function Hero({ onOpenProject }) {
  const project = getProjectById("simvol");
  if (!project) return null;

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Архитектурная сетка и мягкие цветовые пятна */}
      <div
        className="blueprint-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_0%,rgba(0,0,0,0.65)_55%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -top-28 h-[440px] w-[440px] rounded-full bg-ochre/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-32 h-[380px] w-[380px] rounded-full bg-accent/[0.08] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-4 pb-16 pt-9 sm:px-6 sm:pt-12 lg:px-8 lg:pb-20 lg:pt-11 xl:grid-cols-[1.02fr_0.98fr] xl:gap-14">
        <div>
          <Reveal>
            <Badge icon={ShieldCheck}>Фиксируем смету в договоре — без доплат в процессе работ</Badge>
          </Reveal>

          <Reveal delay={60}>
            <h1 className="mt-6 text-[32px] leading-[1.07] sm:text-[44px] lg:text-[52px]">
              Ремонт квартир под ключ в Москве — с{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-accent-dark">поэтапной оплатой</span>
                <span className="absolute inset-x-0 bottom-[0.07em] z-0 h-[0.3em] bg-ochre/40" aria-hidden="true" />
              </span>{" "}
              по факту приёмки
            </h1>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-muted sm:text-[17px]">
              Берём на себя проект, черновые и чистовые материалы, инженерную сантехнику и электрику. Вы принимаете каждый
              этап по чек-листу из 48 пунктов.
            </p>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="#calculator" size="lg" iconRight={ArrowRight}>
                Рассчитать смету за 1 минуту
              </Button>
              <Button href="#objects" size="lg" variant="secondary" icon={ArrowUpRight}>
                Смотреть объекты
              </Button>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <dl className="mt-10 grid grid-cols-1 gap-x-5 gap-y-5 border-t border-line pt-7 sm:grid-cols-3 lg:mt-8">
              {FACTS.map((fact) => (
                <div key={fact.title} className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-card text-accent">
                    <fact.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-[14px] font-bold leading-tight text-ink">{fact.title}</dt>
                    <dd className="mt-1 text-[11.5px] leading-tight text-muted">{fact.note}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Карточка реализованного объекта */}
        <Reveal delay={140} className="relative mx-auto w-full max-w-[640px] xl:max-w-none">
          <div
            className="absolute -right-4 -top-4 hidden h-28 w-28 rounded-tr-[32px] border-r-2 border-t-2 border-ochre/70 xl:block"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-4 -left-4 hidden h-24 w-24 rounded-bl-[28px] border-b-2 border-l-2 border-accent/35 xl:block"
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-[30px] border border-line bg-card shadow-lift">
            <div className="relative aspect-[16/11] overflow-hidden bg-paper-deep sm:aspect-[16/10]">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="h-full w-full object-cover"
                loading="eager"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/5 to-ink/20" aria-hidden="true" />

              <span className="absolute right-3 top-3 rounded-full bg-paper/92 px-3 py-1.5 font-mono text-[11.5px] font-semibold text-ink backdrop-blur-md sm:right-4 sm:top-4">
                № 01 / 6
              </span>

              <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3 sm:inset-x-4 sm:bottom-4">
                <div className="flex flex-col items-start gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-paper/25 bg-ink/65 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-paper backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-ochre" aria-hidden="true" />
                    Реализованный объект
                  </span>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-paper/85">
                    Сдан по чек-листу 48/48
                  </p>
                </div>
                <span className="hidden items-center gap-1.5 rounded-full bg-paper/92 px-3 py-1 text-[11.5px] font-semibold text-ink backdrop-blur sm:inline-flex xl:hidden">
                  <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {project.duration}
                </span>
              </div>
            </div>

            <div className="p-5 sm:p-6">
              <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted">
                {project.object} • {project.area} м² • {project.workTitle}
              </p>

              <div className="mt-4 grid grid-cols-[1.25fr_0.75fr] items-end gap-4 border-t border-line pt-4">
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-muted">Итого</p>
                  <p className="mt-1 font-mono text-[26px] font-bold leading-none text-accent-dark sm:text-[31px] xl:text-[27px] 2xl:text-[31px]">
                    {formatPrice(project.price)}
                    <span className="ml-2 inline-block whitespace-nowrap font-sans text-[13px] font-semibold tracking-normal text-muted">
                      за работы
                    </span>
                  </p>
                  <p className="mt-2 text-[12px] text-muted">
                    <span className="font-mono">{formatNumber(project.pricePerM2)} ₽/м²</span> • 4 раздела сметы
                  </p>
                </div>
                <div className="border-l border-line pl-4">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-muted">Срок</p>
                  <p className="mt-1.5 font-mono text-[15px] font-bold leading-tight text-ink sm:text-[17px]">
                    {project.duration}
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-[11.5px] text-muted">
                    <ClipboardCheck className="h-3.5 w-3.5 shrink-0 text-ochre-dark" aria-hidden="true" />
                    приёмка по 48 пунктам
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenProject?.(project)}
                className="group/link mt-5 inline-flex items-center gap-1.5 rounded-lg text-[13.5px] font-semibold text-accent-dark transition-all hover:gap-2.5 focus-visible:ring-4 focus-visible:ring-accent/20"
              >
                Смотреть смету объекта
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Плавающие технические карточки */}
          <div className="absolute -left-6 top-8 hidden items-center gap-3 rounded-2xl border border-line bg-card/95 px-4 py-3 shadow-lift backdrop-blur xl:flex">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-ochre-soft text-ochre-dark">
              <ClipboardCheck className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[18px] font-bold leading-none text-ink">48 / 48</p>
              <p className="mt-1 text-[10.5px] leading-tight text-muted">
                пунктов приёмки
                <br />
                на каждом этапе
              </p>
            </div>
          </div>

          <div className="absolute -right-5 bottom-[196px] hidden items-center gap-3 rounded-2xl border border-line bg-card/95 px-4 py-3 shadow-lift backdrop-blur xl:flex 2xl:-right-6">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent-dark">
              <Lock className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-semibold leading-none text-ink">Смета зафиксирована</p>
              <p className="mt-1.5 font-mono text-[15px] font-bold leading-none text-accent-dark">0 ₽ доплат</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
