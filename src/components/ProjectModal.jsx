import {
  ArrowRight,
  Building2,
  Cable,
  Clock,
  Hammer,
  Home,
  LayoutGrid,
  Package,
  Paintbrush,
  Ruler,
  ShieldCheck,
} from "lucide-react";
import Modal from "./Modal";
import { Button, Chip } from "./ui";
import { formatNumber, formatPrice } from "../lib/utils";

const GROUP_ICONS = {
  rough: Hammer,
  engineering: Cable,
  finish: Paintbrush,
  materials: Package,
};

function SpecLine({ icon: Icon, label, value }) {
  return (
    <div className="flex gap-3 border-b border-line/70 py-3 first:pt-0 last:border-0 last:pb-0">
      <Icon className="mt-0.5 h-[17px] w-[17px] shrink-0 text-accent" aria-hidden="true" />
      <div className="min-w-0">
        <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-muted">{label}</p>
        <p className="mt-1 text-[13px] font-medium leading-snug text-ink/90">{value}</p>
      </div>
    </div>
  );
}

/** Подробная карточка объекта: паспорт, особенности, полная смета по 4 разделам и CTA. */
export default function ProjectModal({ project, open, onClose, onWant }) {
  if (!project) return null;

  return (
    <Modal open={open} onClose={onClose} size="xl" labelledBy="project-modal-title" panelClassName="p-0">
      {/* Обложка */}
      <div className="relative h-52 shrink-0 sm:h-64">
        <img src={project.image} alt={project.imageAlt} className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/15" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 p-5 pr-14 sm:p-7 sm:pr-16">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-paper/25 bg-paper/15 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-paper backdrop-blur">
              {project.type}
            </span>
            <span className="font-mono text-[11.5px] text-paper/80">
              Объект № {String(project.code ?? "").padStart(2, "0") || "—"}
            </span>
          </div>
          <h2 id="project-modal-title" className="mt-2.5 text-2xl text-paper sm:text-[32px]">
            {project.object}
          </h2>
          <p className="mt-1 text-[13px] font-medium text-paper/75 sm:text-[14px]">
            {project.workTitle} • {project.area} м² • {project.duration}
          </p>
        </div>
      </div>

      <div className="p-5 sm:p-7">
        <div className="flex flex-wrap gap-2">
          <Chip>
            <Home className="h-3.5 w-3.5 text-accent" aria-hidden="true" /> {project.type}
          </Chip>
          <Chip>
            <Ruler className="h-3.5 w-3.5 text-accent" aria-hidden="true" /> Площадь:{" "}
            <span className="font-mono">{project.area} м²</span>
          </Chip>
          <Chip>
            <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" /> Срок:{" "}
            <span className="font-mono">{project.durationShort}</span>
          </Chip>
          <Chip>
            <span className="font-mono text-accent-dark">{project.perM2Label}</span>
          </Chip>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-7">
          {/* Паспорт объекта */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">Паспорт объекта</h3>
            <div className="mt-3">
              <SpecLine icon={LayoutGrid} label="Планировка" value={project.layout} />
              <SpecLine icon={Building2} label="Дом и тип" value={project.building} />
              <SpecLine icon={Cable} label="Инженерия" value={project.engineering} />
              <SpecLine icon={Paintbrush} label="Отделка и подготовка" value={project.finishes} />
            </div>

            <h3 className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-muted">Что решили в проекте</h3>
            <ul className="mt-3 space-y-2.5">
              {project.solves.map((item) => (
                <li key={item} className="flex gap-3 text-[13px] leading-snug text-ink/90">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-ochre/40 bg-ochre-soft/70 p-3.5">
              <ShieldCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-ochre-dark" aria-hidden="true" />
              <div>
                <p className="text-[12.5px] font-bold text-ink">Принято по чек-листу 48/48</p>
                <p className="mt-1 text-[12px] leading-relaxed text-muted">
                  Видеоотчёты со стройки — 2 раза в неделю. Смета зафиксирована в договоре и не менялась в процессе работ.
                </p>
              </div>
            </div>
          </div>

          {/* Смета */}
          <div className="rounded-3xl border border-line bg-paper/70 p-4 sm:p-5">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">Смета по объекту</h3>
              <span className="shrink-0 font-mono text-[11px] text-muted">
                4 раздела • {project.itemsCount} позиций
              </span>
            </div>

            <div className="mt-4 space-y-5">
              {project.estimate.map((group) => {
                const Icon = GROUP_ICONS[group.id] ?? Hammer;
                return (
                  <section key={group.id} aria-label={group.title}>
                    <div className="flex items-center justify-between gap-3 border-b border-line pb-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="grid h-7 w-7 place-items-center rounded-lg text-white"
                          style={{ backgroundColor: group.hex }}
                          aria-hidden="true"
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <h4 className="text-[13.5px] font-extrabold leading-none text-ink">{group.title}</h4>
                      </div>
                      <span className="shrink-0 font-mono text-[13px] font-bold text-ink">{formatPrice(group.total)}</span>
                    </div>

                    <div className="divide-y divide-line/60">
                      {group.items.map((item) => (
                        <div key={item.name} className="flex items-start justify-between gap-3 py-2.5">
                          <div className="min-w-0">
                            <p className="text-[12.5px] font-semibold leading-snug text-ink">{item.name}</p>
                            <p className="mt-0.5 text-[11px] leading-snug text-muted">{item.note}</p>
                          </div>
                          <span className="shrink-0 pt-0.5 font-mono text-[12px] font-medium text-ink/85">
                            {formatNumber(item.price)} ₽
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl border border-accent/25 bg-accent-soft p-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[12px] font-semibold text-accent-dark">Итого по объекту</p>
                  <p className="mt-0.5 text-[11px] text-muted">
                    {formatNumber(project.pricePerM2)} ₽/м² • работы и черновые материалы
                  </p>
                </div>
                <p className="font-mono text-2xl font-bold leading-none text-accent-dark sm:text-[28px]">
                  {formatPrice(project.price)}
                </p>
              </div>
            </div>

            <p className="mt-3 text-[11.5px] leading-relaxed text-muted">
              В смету входят работы, инженерия, чистовая отделка и черновые материалы. Чистовые материалы — плитка, ламинат,
              двери, сантехника и свет — подбираются по проекту и считаются отдельно.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-6 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-[13px] leading-relaxed text-muted">
            Хотите такой же ремонт в своей квартире? Инженер посчитает смету под вашу планировку после бесплатного замера.
          </p>
          <Button onClick={() => onWant?.(project)} iconRight={ArrowRight} className="w-full shrink-0 sm:w-auto">
            Хочу такой же ремонт
          </Button>
        </div>
      </div>
    </Modal>
  );
}
