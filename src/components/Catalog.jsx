import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Clock, Ruler } from "lucide-react";
import { PROJECTS, PROJECT_FILTERS } from "../data/projects";
import { cn, formatPrice } from "../lib/utils";
import Reveal, { SectionHeading } from "./Reveal";

const DESKTOP_VISIBLE = 3;

function pluralObjects(count) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return "объект";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "объекта";
  return "объектов";
}

function ProjectCard({ project, onOpen, index, className }) {
  return (
    <article
      className={cn(
        "group relative flex animate-card flex-col overflow-hidden rounded-3xl border border-line bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-ink/15 hover:shadow-lift",
        className
      )}
      style={{ animationDelay: `${Math.min(index * 55, 275)}ms` }}
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Смотреть смету объекта: ${project.object}, ${project.area} м², ${formatPrice(project.price)}`}
        className="absolute inset-0 z-20 rounded-3xl focus-visible:ring-4 focus-visible:ring-accent/25"
      />

      <div className="relative aspect-[4/3] overflow-hidden bg-paper-deep">
        <img
          src={project.image}
          alt={project.imageAlt}
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-ink/10" aria-hidden="true" />

        <span className="absolute left-3 top-3 max-w-[68%] truncate rounded-full border border-paper/25 bg-ink/65 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-paper backdrop-blur-md">
          {project.type}
        </span>
        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-paper/92 px-3 py-1.5 font-mono text-[11.5px] font-semibold text-ink backdrop-blur-md">
          <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          {project.durationShort}
        </span>

        <span className="absolute bottom-3 left-3 rounded-lg bg-ink/55 px-2.5 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-paper/90 backdrop-blur-sm">
          Объект № {String(project.code).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[19px] leading-tight sm:text-[20px]">{project.object}</h3>
        <p className="mt-1.5 text-[13px] leading-snug text-muted">{project.summary}</p>

        <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-4">
          <div>
            <dt className="text-[10.5px] font-bold uppercase tracking-[0.13em] text-muted">Формат</dt>
            <dd className="mt-1 text-[13px] font-semibold leading-snug text-ink">{project.workTitle}</dd>
          </div>
          <div>
            <dt className="text-[10.5px] font-bold uppercase tracking-[0.13em] text-muted">Площадь</dt>
            <dd className="mt-1 flex items-center gap-1.5 font-mono text-[13px] font-semibold text-ink">
              <Ruler className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              {project.area} м²
            </dd>
          </div>
        </dl>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.13em] text-muted">Смета объекта</p>
            <p className="mt-1 font-mono text-[12px] text-muted">{project.perM2Label}</p>
          </div>
          <p className="text-right font-mono text-[21px] font-bold leading-none text-accent-dark">
            {formatPrice(project.price)}
          </p>
        </div>

        <span className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-accent-dark transition-all group-hover:gap-2.5">
          Смотреть смету
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}

export default function Catalog({ onOpenProject }) {
  const [filterId, setFilterId] = useState("all");
  const [expanded, setExpanded] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollerRef = useRef(null);

  const projects = useMemo(
    () => (filterId === "all" ? PROJECTS : PROJECTS.filter((project) => project.category === filterId)),
    [filterId]
  );

  const updateActiveSlide = useCallback(() => {
    const el = scrollerRef.current;
    if (!el || !el.children.length) return;
    const paddingLeft = parseFloat(window.getComputedStyle(el).paddingLeft) || 0;
    const anchor = el.getBoundingClientRect().left + paddingLeft;
    let closest = 0;
    let minDist = Infinity;
    Array.from(el.children).forEach((child, index) => {
      const dist = Math.abs(child.getBoundingClientRect().left - anchor);
      if (dist < minDist) {
        minDist = dist;
        closest = index;
      }
    });
    setActiveSlide(closest);
  }, []);

  useEffect(() => {
    setExpanded(false);
    setActiveSlide(0);
    if (scrollerRef.current) scrollerRef.current.scrollLeft = 0;
  }, [filterId]);

  useEffect(() => {
    window.addEventListener("resize", updateActiveSlide);
    return () => window.removeEventListener("resize", updateActiveSlide);
  }, [updateActiveSlide]);

  const scrollToSlide = (index) => {
    const el = scrollerRef.current;
    const maxIndex = Math.max(projects.length - 1, 0);
    const target = Math.min(Math.max(index, 0), maxIndex);
    if (!el) return;
    const child = el.children[target];
    if (child) {
      const paddingLeft = parseFloat(window.getComputedStyle(el).paddingLeft) || 0;
      const delta = child.getBoundingClientRect().left - el.getBoundingClientRect().left - paddingLeft;
      el.scrollTo({ left: el.scrollLeft + delta, behavior: "smooth" });
    }
    setActiveSlide(target);
  };

  const hiddenDesktopCount = Math.max(projects.length - DESKTOP_VISIBLE, 0);
  const safeActive = Math.min(activeSlide, Math.max(projects.length - 1, 0));

  return (
    <section id="objects" className="relative border-y border-line bg-paper-deep">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-paper to-transparent"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Реализованные объекты"
              title="Шесть квартир с открытой сметой"
              subtitle="Объекты в Москве и МО: от компактной студии по White Box до дизайнерского ремонта с двумя санузлами. Нажмите на карточку — покажем смету по четырём разделам."
            />
          </Reveal>

          <Reveal delay={80} className="shrink-0">
            <p className="text-[13px] text-muted lg:text-right">
              Показано <span className="font-mono font-semibold text-ink">{projects.length}</span> из{" "}
              <span className="font-mono font-semibold text-ink">{PROJECTS.length}</span> объектов
            </p>
            <p className="mt-1.5 flex items-center gap-2 text-[12px] text-muted lg:justify-end">
              <span className="h-1.5 w-1.5 rounded-full bg-ochre" aria-hidden="true" />
              Сметы фиксировались в договоре и не менялись
            </p>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div
            role="group"
            aria-label="Фильтр объектов по типу"
            className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
          >
            {PROJECT_FILTERS.map((item) => {
              const active = filterId === item.id;
              const count = item.id === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.category === item.id).length;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilterId(item.id)}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[13.5px] font-semibold transition-all duration-200 focus-visible:ring-4 focus-visible:ring-accent/20",
                    active
                      ? "border-accent bg-accent text-white shadow-[0_12px_26px_-14px_rgba(185,82,44,0.95)]"
                      : "border-line bg-card text-muted hover:border-ink/20 hover:text-ink"
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 font-mono text-[10.5px] font-semibold leading-none",
                      active ? "bg-white/20 text-white" : "bg-paper-deep text-muted"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div
          key={filterId}
          ref={scrollerRef}
          onScroll={updateActiveSlide}
          className="no-scrollbar relative -mx-4 mt-7 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto overscroll-x-contain px-4 pb-1 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0 md:snap-none"
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={onOpenProject}
              index={index}
              className={cn(
                "w-[85vw] shrink-0 snap-start md:w-auto md:shrink",
                !expanded && index >= DESKTOP_VISIBLE && "md:hidden"
              )}
            />
          ))}
        </div>

        {projects.length > 1 && (
          <div className="mt-4 flex items-center justify-between gap-3 md:hidden">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToSlide(safeActive - 1)}
                disabled={safeActive === 0}
                aria-label="Предыдущий объект"
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-card text-ink transition hover:border-ink/20 hover:shadow-soft focus-visible:ring-4 focus-visible:ring-accent/20 disabled:cursor-default disabled:opacity-35 disabled:hover:border-line disabled:hover:shadow-none"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(safeActive + 1)}
                disabled={safeActive >= projects.length - 1}
                aria-label="Следующий объект"
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-card text-ink transition hover:border-ink/20 hover:shadow-soft focus-visible:ring-4 focus-visible:ring-accent/20 disabled:cursor-default disabled:opacity-35 disabled:hover:border-line disabled:hover:shadow-none"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="font-mono text-[12px] font-semibold text-muted" aria-live="polite">
              <span className="text-ink">{safeActive + 1}</span> / {projects.length}
            </p>
          </div>
        )}

        {hiddenDesktopCount > 0 && (
          <div className="mt-6 hidden justify-center md:flex">
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-3 text-[13.5px] font-semibold text-ink transition hover:border-ink/20 hover:shadow-soft focus-visible:ring-4 focus-visible:ring-accent/20"
            >
              {expanded ? (
                <>
                  Свернуть до 3
                  <ChevronUp className="h-4 w-4 text-accent" aria-hidden="true" />
                </>
              ) : (
                <>
                  Показать ещё {hiddenDesktopCount} {pluralObjects(hiddenDesktopCount)}
                  <ChevronDown className="h-4 w-4 text-accent" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}

        <Reveal delay={80}>
          <p className="mt-8 max-w-3xl text-[13px] leading-relaxed text-muted">
            В сметах объектов учтены работы, инженерия, чистовая отделка и черновые материалы. Чистовые материалы — плитка,
            ламинат, двери, сантехника и свет — подбираются по проекту и считаются отдельно.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
