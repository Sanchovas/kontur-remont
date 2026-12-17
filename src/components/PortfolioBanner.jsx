import { ArrowUpRight, Code2 } from "lucide-react";
import { Button } from "./ui";
import Reveal from "./Reveal";

const PORTFOLIO_URL = "https://t.me/Sanchovaz";

/** Авторская плашка-связка с портфолио разработчика перед футером. */
export default function PortfolioBanner() {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-[1240px] px-4 pb-14 pt-2 sm:px-6 sm:pb-16 lg:px-8">
        <Reveal>
          <div className="blueprint-dark relative overflow-hidden rounded-[30px] bg-ink px-5 py-7 text-paper shadow-lift sm:px-8 sm:py-8 lg:px-10">
            <div
              className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-accent/30 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-ochre/15 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="absolute right-8 top-6 hidden h-16 w-16 rounded-tr-2xl border-r-2 border-t-2 border-ochre/50 lg:block"
              aria-hidden="true"
            />

            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
              <div className="flex items-start gap-4">
                <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-2xl border border-paper/15 bg-paper/[0.06] text-ochre sm:grid">
                  <Code2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="max-w-2xl">
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ochre">
                    Разработка лендингов
                  </p>
                  <p className="mt-2.5 text-[15.5px] font-semibold leading-snug text-paper sm:text-[18px]">
                    Это демонстрационный сайт. Хотите такой же лендинг с калькулятором сметы для вашей ремонтной компании?
                  </p>
                </div>
              </div>

              <Button
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                iconRight={ArrowUpRight}
                className="shrink-0"
              >
                Заказать разработку
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
