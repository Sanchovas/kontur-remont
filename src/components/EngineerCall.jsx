import { BadgeCheck, CalendarCheck, Clock, MapPin, Phone, Ruler } from "lucide-react";
import LeadForm from "./LeadForm";
import Reveal from "./Reveal";

const BENEFITS = [
  "Лазерный замер всех помещений и проверка геометрии стен",
  "Проверка электрики, вентиляции, стояков и стяжки",
  "Предварительная вилка бюджета и срока прямо на месте",
  "Выезд по Москве и МО — бесплатно, в течение 24 часов",
];

const CONTACTS = [
  { icon: Phone, label: "Телефон", value: "+7 (495) 000-00-00", mono: true },
  { icon: MapPin, label: "География", value: "Москва и Московская область" },
  { icon: Clock, label: "График", value: "Ежедневно 09:00–21:00, включая выходные" },
  { icon: Ruler, label: "Стоимость выезда", value: "0 ₽ — замер и консультация бесплатны" },
];

export default function EngineerCall() {
  return (
    <section id="engineer" className="relative border-b border-line bg-paper">
      <div
        className="blueprint-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,transparent,black_35%,black_70%,transparent)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8">
          {/* Левая карточка */}
          <Reveal>
            <div className="blueprint-dark relative flex h-full flex-col overflow-hidden rounded-[30px] bg-ink p-6 text-paper shadow-lift sm:p-8">
              <div
                className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-accent/25 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-ochre/40 bg-ochre/15 px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-ochre">
                  <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Бесплатный выезд • 24 часа
                </span>

                <h2 className="mt-5 text-3xl leading-tight text-paper sm:text-[36px]">
                  Вызвать инженера на замер
                </h2>
                <p className="mt-4 max-w-lg text-[14.5px] leading-relaxed text-paper/65">
                  Приедем в удобное время, измерим квартиру лазерным дальномером, проверим инженерию и на месте назовём
                  вилку бюджета. Замер ни к чему не обязывает — вы получите понятные цифры и сможете спокойно принять решение.
                </p>

                <ul className="mt-6 space-y-3">
                  {BENEFITS.map((benefit) => (
                    <li key={benefit} className="flex gap-3 text-[13.5px] leading-snug text-paper/90">
                      <BadgeCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-ochre" aria-hidden="true" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-auto pt-8">
                <div className="grid gap-x-6 gap-y-4 border-t border-paper/12 pt-6 sm:grid-cols-2">
                  {CONTACTS.map((contact) => (
                    <div key={contact.label} className="flex items-start gap-3">
                      <contact.icon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-ochre" aria-hidden="true" />
                      <div>
                        <p className="text-[10.5px] font-bold uppercase tracking-[0.13em] text-paper/45">{contact.label}</p>
                        <p
                          className={`mt-1 text-[13.5px] font-medium leading-snug text-paper ${
                            contact.mono ? "font-mono" : ""
                          }`}
                        >
                          {contact.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-paper/10 bg-paper/[0.06] px-4 py-3 font-mono text-[11.5px] text-paper/60">
                  <span>Замерщик работает ежедневно 09:00–21:00</span>
                  <span className="hidden h-3 w-px bg-paper/20 sm:block" aria-hidden="true" />
                  <span>Выезд по Москве и МО — 0 ₽</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Форма */}
          <Reveal delay={100}>
            <div className="rounded-[30px] border border-line bg-card p-6 shadow-lift sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.15em] text-accent-dark">
                    Заявка на выезд
                  </p>
                  <h3 className="mt-2 text-2xl leading-tight sm:text-[28px]">Оставьте контакты</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                    Перезвоним в течение 15 минут в рабочее время и согласуем удобный день и время замера.
                  </p>
                </div>
                <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent sm:grid">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-6">
                <LeadForm source="Секция «Вызов инженера»" submitLabel="Записаться на бесплатный выезд" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
