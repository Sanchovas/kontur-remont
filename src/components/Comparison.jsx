import { Cable, Check, ClipboardCheck, FileText, ShieldCheck, UserRound, Video, Wallet, X } from "lucide-react";
import Reveal, { SectionHeading } from "./Reveal";

const ROWS = [
  {
    icon: FileText,
    criterion: "Смета",
    ours: {
      title: "Фиксируется до рубля в договоре",
      detail: "Смета — приложение к договору. Любые изменения — только по вашему письменному согласию.",
    },
    theirs: {
      title: "растёт на 30–50% в процессе",
      detail: "«Не учли», «подорожали материалы», «так получилось» — доплата находится уже после начала работ.",
    },
  },
  {
    icon: Wallet,
    criterion: "Оплата",
    ours: {
      title: "Поэтапно после приёмки акта работ",
      detail: "Вы платите за следующий этап только после того, как приняли предыдущий и подписали акт.",
    },
    theirs: {
      title: "постоянные авансы",
      detail: "Деньги вперёд на материалы и «на жизнь», а объём работ приходится выбивать.",
    },
  },
  {
    icon: Cable,
    criterion: "Инженерия",
    ours: {
      title: "Сборка щитов и коллекторов по проекту, опрессовка труб",
      detail: "Схемы разводки, маркировка линий и акты скрытых работ остаются у вас.",
    },
    theirs: {
      title: "«сделаем как всегда»",
      detail: "Скрутки вместо клемм, коллектор «на глаз» и никаких актов скрытых работ.",
    },
  },
  {
    icon: ShieldCheck,
    criterion: "Гарантия",
    ours: {
      title: "3 года по договору от юрлица",
      detail: "Гарантийный талон, реквизиты ООО и понятный регламент устранения замечаний.",
    },
    theirs: {
      title: "пропадают после расчёта",
      detail: "Телефон перестаёт отвечать, как только подписан акт и выплачена последняя сумма.",
    },
  },
];

const STATS = [
  { icon: ClipboardCheck, value: "48 пунктов", label: "в чек-листе приёмки каждого этапа" },
  { icon: ShieldCheck, value: "3 года", label: "гарантии по договору от юрлица" },
  { icon: Wallet, value: "0 ₽", label: "аванса за работы — оплата после приёмки" },
  { icon: Video, value: "2 раза", label: "в неделю — видеоотчёты со стройки" },
];

function BrandCell({ light = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg ${
          light ? "bg-accent text-white" : "border border-line bg-paper-deep text-muted"
        }`}
        aria-hidden="true"
      >
        {light ? (
          <span className="text-[11px] font-extrabold">К</span>
        ) : (
          <UserRound className="h-3.5 w-3.5" strokeWidth={2.4} />
        )}
      </span>
      <span className={`text-[11px] font-bold uppercase tracking-[0.14em] ${light ? "text-accent-dark" : "text-muted"}`}>
        {light ? "КОНТУР // РЕМОНТ" : "Частная бригада с Авито"}
      </span>
    </span>
  );
}

export default function Comparison() {
  return (
    <section id="why" className="relative border-b border-line bg-paper">
      <div className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Сравнение"
            title="Почему с нами спокойнее, чем с частной бригадой"
            subtitle="Мы не обещаем «дешевле всех». Мы делаем так, чтобы цена, срок и качество были понятны до начала работ и не менялись после."
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-10 overflow-hidden rounded-3xl border border-line bg-card shadow-soft">
            <div className="hidden border-b border-line bg-paper/70 lg:grid lg:grid-cols-[0.72fr_1.34fr_1.08fr]">
              <div className="px-6 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">Критерий</div>
              <div className="px-6 py-4">
                <BrandCell light />
              </div>
              <div className="px-6 py-4">
                <BrandCell />
              </div>
            </div>

            {ROWS.map((row) => (
              <div
                key={row.criterion}
                className="border-b border-line last:border-0 lg:grid lg:grid-cols-[0.72fr_1.34fr_1.08fr]"
              >
                <div className="flex items-center gap-3 border-b border-line/70 bg-paper/60 px-5 py-4 lg:border-0 lg:bg-transparent lg:px-6">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line bg-card text-accent">
                    <row.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <span className="text-[15.5px] font-extrabold text-ink">{row.criterion}</span>
                </div>

                <div className="px-5 py-4 lg:bg-accent-soft/45 lg:px-6 lg:py-5">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.13em] text-accent-dark lg:hidden">
                    КОНТУР // РЕМОНТ
                  </p>
                  <div className="flex gap-3">
                    <span
                      className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-white"
                      aria-hidden="true"
                    >
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <div>
                      <p className="text-[14px] font-bold leading-snug text-ink">{row.ours.title}</p>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{row.ours.detail}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-line/60 px-5 py-4 lg:border-0 lg:px-6 lg:py-5">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.13em] text-muted lg:hidden">
                    Частная бригада с Авито
                  </p>
                  <div className="flex gap-3">
                    <span
                      className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line bg-paper-deep text-muted"
                      aria-hidden="true"
                    >
                      <X className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <div>
                      <p className="text-[14px] font-semibold leading-snug text-ink/75">{row.theirs.title}</p>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{row.theirs.detail}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <Reveal key={stat.value} delay={index * 70}>
              <div className="flex h-full items-start gap-3.5 rounded-2xl border border-line bg-card p-5 shadow-soft">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-dark">
                  <stat.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[22px] font-bold leading-none text-ink">{stat.value}</p>
                  <p className="mt-1.5 text-[12.5px] leading-snug text-muted">{stat.label}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
