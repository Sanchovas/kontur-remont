import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Button } from "./ui";
import { LogoMark } from "./Logo";
import { cn } from "../lib/utils";

const NAV = [
  { label: "Объекты", href: "#objects" },
  { label: "Пакеты работ", href: "#packages" },
  { label: "Калькулятор", href: "#calculator" },
  { label: "Этапы", href: "#steps" },
];

const BRAND_PHONE = "+7 (495) 000-00-00";

function Logo() {
  return (
    <a href="#top" className="flex shrink-0 items-center gap-3 rounded-2xl" aria-label="КОНТУР // РЕМОНТ — на главную">
      <LogoMark className="h-10 w-10 shrink-0" />
      <span className="flex min-w-0 flex-col justify-center">
        <span className="whitespace-nowrap text-[15px] font-extrabold leading-none tracking-tight text-ink sm:text-[15.5px]">
          КОНТУР <span className="text-accent">//</span> РЕМОНТ
        </span>
        <span className="mt-1 hidden whitespace-nowrap text-[10.5px] font-medium leading-none text-muted sm:block">
          Ремонт квартир под ключ • Москва и МО
        </span>
      </span>
    </a>
  );
}

export default function Header({ onCallEngineer }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "border-line bg-paper/90 shadow-[0_12px_32px_-26px_rgba(30,36,34,0.45)] backdrop-blur-xl"
          : "border-transparent bg-paper/72 backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-[70px] max-w-[1240px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:h-[76px] lg:px-8">
        <Logo />

        <nav aria-label="Основная навигация" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-xl px-3.5 py-2 text-[14px] font-semibold text-muted transition-colors hover:bg-paper-deep hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <span
            title="Демонстрационный номер бренда"
            className="hidden cursor-default items-center gap-2 rounded-xl px-3 py-2 font-mono text-[13.5px] font-medium text-ink xl:flex"
          >
            <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
            {BRAND_PHONE}
          </span>

          <a
            href="#contacts"
            aria-label={`Контакты КОНТУР // РЕМОНТ: ${BRAND_PHONE}`}
            className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-card text-ink transition-colors hover:border-ink/20 xl:hidden"
          >
            <Phone className="h-[18px] w-[18px] text-accent" aria-hidden="true" />
          </a>

          {/* На мобильных кнопка скрыта из верхней панели — она остаётся в бургер-меню. */}
          <div className="hidden sm:inline-flex">
            <Button size="sm" onClick={onCallEngineer}>
              Вызвать инженера
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-card text-ink transition-colors hover:border-ink/20 lg:hidden"
          >
            {menuOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="mobile-nav" className="animate-menu border-t border-line bg-paper/97 backdrop-blur-xl lg:hidden">
          <div className="mx-auto max-w-[1240px] space-y-1 px-4 py-4 sm:px-6">
            <p className="px-3.5 pb-1 text-[10.5px] font-bold uppercase tracking-[0.16em] text-muted">
              Ремонт квартир под ключ • Москва и МО
            </p>
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-xl px-3.5 py-3 text-[15px] font-semibold text-ink transition-colors hover:bg-paper-deep"
              >
                {item.label}
              </a>
            ))}
            <div className="grid gap-2 pt-2 sm:grid-cols-2">
              <Button
                variant="primary"
                onClick={() => {
                  setMenuOpen(false);
                  onCallEngineer();
                }}
              >
                Вызвать инженера
              </Button>
              <Button variant="secondary" href="#contacts" icon={Phone} onClick={() => setMenuOpen(false)}>
                <span className="font-mono">{BRAND_PHONE}</span>
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
