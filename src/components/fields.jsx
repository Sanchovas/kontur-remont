import { useId } from "react";
import { Check, Phone } from "lucide-react";
import { cn, formatPhone } from "../lib/utils";
import { MESSENGERS } from "./BrandIcons";

export function Field({ label, hint, error, children, htmlFor }) {
  return (
    <div className="space-y-1.5">
      {label ? (
        <label htmlFor={htmlFor} className="block text-[13px] font-semibold text-ink">
          {label}
        </label>
      ) : null}
      {children}
      {error ? (
        <p className="text-[12px] font-medium text-red-600" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="text-[12px] text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

const inputBase =
  "w-full rounded-xl border bg-card px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-muted/55 focus:ring-4 focus:ring-accent/12";

export function TextInput({ icon: Icon, error, className, ...rest }) {
  return (
    <div className="relative">
      {Icon ? (
        <Icon
          className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
      ) : null}
      <input
        aria-invalid={error ? "true" : undefined}
        {...rest}
        className={cn(
          inputBase,
          Icon && "pl-11",
          error ? "border-red-400 focus:border-red-400" : "border-line focus:border-accent",
          className
        )}
      />
    </div>
  );
}

export function TextArea({ error, className, ...rest }) {
  return (
    <textarea
      aria-invalid={error ? "true" : undefined}
      {...rest}
      className={cn(
        inputBase,
        "min-h-[92px] resize-none",
        error ? "border-red-400 focus:border-red-400" : "border-line focus:border-accent",
        className
      )}
    />
  );
}

/** Телефон с маской +7 (999) 999-99-99. */
export function PhoneInput({ value, onChange, error, id, ...rest }) {
  const autoId = useId();
  return (
    <TextInput
      id={id ?? autoId}
      error={error}
      value={value}
      inputMode="tel"
      autoComplete="tel"
      placeholder="+7 (___) ___-__-__"
      onChange={(event) => onChange(formatPhone(event.target.value))}
      {...rest}
    />
  );
}

const PHONE_CHANNEL = {
  id: "phone",
  name: "По телефону",
  Icon: Phone,
  accent: "text-accent",
  ring: "border-accent/40 bg-accent-soft",
};

export function getContactHint(id) {
  return id === "phone"
    ? "Перезвоним один раз в течение 15 минут в рабочее время"
    : "Инженер напишет в мессенджер без спама и навязчивых звонков";
}

/**
 * Единый выбор канала ответа: Telegram / MAX / звонок.
 * Используется во всех формах заявки и на четвёртом шаге расчёта.
 */
export function ContactPicker({ value, onChange, className, ariaLabel }) {
  const options = [...MESSENGERS, PHONE_CHANNEL];

  return (
    <div
      className={cn("grid grid-cols-1 gap-2.5 sm:grid-cols-3", className)}
      role="radiogroup"
      aria-label={ariaLabel ?? "Куда удобнее ответить"}
    >
      {options.map((item) => {
        const active = value === item.id;
        return (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(item.id)}
            className={cn(
              "flex min-w-0 items-center gap-2 rounded-xl border px-3 py-3 text-left transition-all duration-200 focus-visible:ring-4 focus-visible:ring-accent/20 sm:gap-3 sm:px-3.5",
              active ? item.ring : "border-line bg-card hover:border-ink/20"
            )}
          >
            <item.Icon className={cn("h-[18px] w-[18px] shrink-0", active ? item.accent : "text-muted")} />
            <span className={cn("min-w-0 truncate text-[13px] font-semibold leading-none sm:text-[14px]", active ? "text-ink" : "text-muted")}>
              {item.name}
            </span>
            <span
              className={cn(
                "ml-auto grid h-5 w-5 shrink-0 place-items-center rounded-full border transition",
                active ? "border-accent bg-accent text-white" : "border-line"
              )}
              aria-hidden="true"
            >
              {active ? <Check className="h-3 w-3" strokeWidth={3} /> : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Совместимый алиас для старых импортов. */
export function MessengerPicker({ value, onChange, className }) {
  return (
    <ContactPicker
      value={value}
      onChange={onChange}
      className={className}
      ariaLabel="Куда удобнее ответить: Telegram, MAX или по телефону"
    />
  );
}

/** Ошибка отправки/валидации — единый стиль. */
export function FormError({ children }) {
  if (!children) return null;
  return (
    <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] font-medium text-red-700" role="alert">
      {children}
    </p>
  );
}
