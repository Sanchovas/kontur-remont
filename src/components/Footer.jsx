import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { LogoMark } from "./Logo";

const NAV = [
  { label: "Объекты", href: "#objects" },
  { label: "Пакеты работ", href: "#packages" },
  { label: "Калькулятор", href: "#calculator" },
  { label: "Сравнение", href: "#why" },
  { label: "Этапы работы", href: "#steps" },
  { label: "Вызвать инженера", href: "#engineer" },
];

const CONTACTS = [
  { icon: Phone, label: "+7 (495) 000-00-00", mono: true, note: "демонстрационный номер" },
  { icon: Mail, label: "info@kontur-remont.ru", href: "mailto:info@kontur-remont.ru" },
  { icon: MapPin, label: "Москва и МО, выезд инженера — 0 ₽" },
  { icon: Clock, label: "Ежедневно 09:00–21:00, замер в течение 24 часов" },
];

const LEGAL = [
  ["Юридическое лицо", "ООО «КОНТУР СТРОЙ»"],
  ["Налоговые реквизиты", "ИНН 7700000000 / КПП 770001001"],
  ["Регистрационный номер", "ОГРН 1207700000000"],
  ["Юр. адрес", "125009, г. Москва, ул. Проектируемая, д. 4, стр. 2"],
];

export default function Footer() {
  return (
    <footer id="contacts" className="bg-ink text-paper">
      <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.7fr_1fr_1.05fr]">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark className="h-10 w-10 shrink-0" />
              <span className="whitespace-nowrap text-[15.5px] font-extrabold tracking-tight text-paper">
                КОНТУР <span className="text-ochre">//</span> РЕМОНТ
              </span>
            </div>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-paper/60">
              Студия инженерного ремонта квартир под ключ в Москве и МО. Проектируем, считаем смету до рубля и ведём объект
              до сдачи по чек-листу из 48 пунктов.
            </p>
            <p className="mt-5 font-mono text-[12px] text-paper/45">
              Ремонт квартир под ключ • Москва и МО • с 2016 года
            </p>
          </div>

          <nav aria-label="Навигация в подвале">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-paper/45">Навигация</h2>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-[13.5px] text-paper/80 transition-colors hover:text-ochre">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-paper/45">Контакты</h2>
            <ul className="mt-4 space-y-3">
              {CONTACTS.map((contact) => (
                <li key={contact.label} className="flex items-start gap-2.5">
                  <contact.icon className="mt-0.5 h-4 w-4 shrink-0 text-ochre" aria-hidden="true" />
                  <div>
                    {contact.href ? (
                      <a
                        href={contact.href}
                        className={`text-[13.5px] text-paper/85 transition-colors hover:text-ochre ${
                          contact.mono ? "font-mono" : ""
                        }`}
                      >
                        {contact.label}
                      </a>
                    ) : (
                      <span className={`text-[13.5px] leading-snug text-paper/75 ${contact.mono ? "font-mono" : ""}`}>
                        {contact.label}
                      </span>
                    )}
                    {contact.note ? (
                      <span className="mt-0.5 block text-[11px] text-paper/40">{contact.note}</span>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-paper/45">Реквизиты</h2>
            <dl className="mt-4 space-y-3">
              {LEGAL.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[11.5px] text-paper/45">{label}</dt>
                  <dd className="font-mono text-[12.5px] leading-snug text-paper/80">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-paper/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-paper/50">
            © {new Date().getFullYear()} КОНТУР // РЕМОНТ. Цены на сайте не являются публичной офертой.
          </p>
          <p className="text-[12px] text-paper/50">
            Разработка сайта: Александр{" "}
            <a
              href="https://t.me/Moryganov"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ochre underline-offset-4 transition hover:underline"
            >
              (@Moryganov)
            </a>
          </p>
        </div>

        <p className="mt-4 max-w-4xl text-[12px] leading-relaxed text-paper/45">
          Сайт является демонстрационным концептом: все указанные цены, сроки, адреса, реквизиты и контактные данные вымышлены
          и носят исключительно ознакомительный характер. Информация не является публичной офертой. Фотографии объектов —
          иллюстративные, с фотостока Pexels.
        </p>
      </div>
    </footer>
  );
}
