import { useEffect, useId, useState } from "react";
import { Check, CircleCheck, Send, User } from "lucide-react";
import { Button, Spinner } from "./ui";
import { getMessengerName } from "./BrandIcons";
import { ContactPicker, Field, FormError, PhoneInput, TextArea, TextInput, getContactHint } from "./fields";
import { cn, isValidName, isValidPhone, submitLead } from "../lib/utils";

const EMPTY = { name: "", phone: "", messenger: "telegram", comment: "" };

/**
 * Универсальная форма заявки: используется и в модалке, и в секции вызова инженера.
 * После отправки показывает экран подтверждения.
 */
export default function LeadForm({
  presetProject = null,
  submitLabel = "Отправить заявку",
  source = "Лендинг",
  onSuccess,
  className,
}) {
  const uid = useId().replace(/:/g, "");
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (presetProject) {
      setValues((prev) => ({ ...prev, comment: `Интересует объект: ${presetProject.title ?? presetProject.object}` }));
    }
  }, [presetProject]);

  const update = (key) => (event) => {
    const value = event?.target ? event.target.value : event;
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!isValidName(values.name)) nextErrors.name = "Укажите имя, чтобы инженер знал, как к вам обращаться";
    if (!isValidPhone(values.phone)) nextErrors.phone = "Введите номер полностью: +7 (___) ___-__-__";

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setStatus("sending");
    try {
      await submitLead({
        source,
        name: values.name.trim(),
        phone: values.phone,
        messenger: values.messenger,
        comment: values.comment.trim(),
        project: presetProject ? presetProject.object ?? presetProject.title : null,
      });
      setStatus("sent");
      onSuccess?.({ ...values });
    } catch (error) {
      setStatus("idle");
      setErrors({ form: "Не удалось отправить заявку. Попробуйте ещё раз или позвоните: +7 (495) 000-00-00." });
    }
  };

  const reset = () => {
    setValues(presetProject ? { ...EMPTY, comment: `Интересует объект: ${presetProject.title ?? presetProject.object}` } : EMPTY);
    setErrors({});
    setStatus("idle");
  };

  if (status === "sent") {
    return (
      <div className={cn("animate-pop text-center", className)}>
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-accent-soft">
          <CircleCheck className="h-8 w-8 text-accent" strokeWidth={2} />
        </div>
        <h3 className="mt-5 text-2xl">Заявка принята!</h3>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-muted">
          {values.messenger === "phone"
            ? `Спасибо, ${values.name.trim() || "друг"}! Инженер «КОНТУР // РЕМОНТ» перезвонит в течение 15 минут в рабочее время и согласует удобное время выезда.`
            : `Спасибо, ${values.name.trim() || "друг"}! Инженер «КОНТУР // РЕМОНТ» свяжется с вами в течение 15 минут в рабочее время, согласует удобное время выезда и ответит в ${getMessengerName(values.messenger)}.`}
        </p>

        <dl className="mx-auto mt-6 max-w-md space-y-2 rounded-2xl border border-line bg-paper/70 p-4 text-left">
          {[
            ["Имя", values.name.trim() || "—"],
            ["Телефон", values.phone],
            ["Способ связи", values.messenger === "phone" ? "По телефону" : getMessengerName(values.messenger)],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-4 text-[13px]">
              <dt className="text-muted">{label}</dt>
              <dd className="font-mono font-medium text-ink">{value}</dd>
            </div>
          ))}
        </dl>

        <button
          type="button"
          onClick={reset}
          className="mt-5 text-[13px] font-semibold text-accent underline-offset-4 transition hover:underline"
        >
          Отправить ещё одну заявку
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-4", className)} noValidate>
      {presetProject ? (
        <div className="flex items-center gap-3 rounded-2xl border border-accent/25 bg-accent-soft px-4 py-3">
          <Check className="h-4 w-4 shrink-0 text-accent" strokeWidth={3} aria-hidden="true" />
          <p className="text-[13px] font-semibold text-accent-dark">
            Объект уже подставлен: <span className="font-mono">{presetProject.title ?? presetProject.object}</span>
          </p>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Ваше имя" error={errors.name} htmlFor={`${uid}-name`}>
          <TextInput
            id={`${uid}-name`}
            icon={User}
            value={values.name}
            error={errors.name}
            autoComplete="name"
            placeholder="Например, Анна"
            onChange={update("name")}
            data-autofocus=""
          />
        </Field>

        <Field label="Телефон" error={errors.phone} htmlFor={`${uid}-phone`}>
          <PhoneInput id={`${uid}-phone`} value={values.phone} error={errors.phone} onChange={update("phone")} />
        </Field>
      </div>

      <Field label="Куда удобнее ответить" hint={getContactHint(values.messenger)}>
        <ContactPicker
          value={values.messenger}
          onChange={update("messenger")}
          ariaLabel="Куда удобнее ответить: Telegram, MAX или по телефону"
        />
      </Field>

      <Field label="Комментарий" hint="Необязательно: ЖК, площадь, удобное время выезда">
        <TextArea
          value={values.comment}
          placeholder="Например: ЖК «Символ», 64 м², удобно в субботу после 12:00"
          onChange={update("comment")}
          maxLength={400}
        />
      </Field>

      <FormError>{errors.form}</FormError>

      <Button
        type="submit"
        size="md"
        className="w-full"
        icon={status === "sending" ? undefined : Send}
        disabled={status === "sending"}
      >
        {status === "sending" ? (
          <>
            <Spinner /> Отправляем…
          </>
        ) : (
          submitLabel
        )}
      </Button>

      <p className="text-center text-[11.5px] leading-relaxed text-muted">
        {values.messenger === "phone"
          ? "Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных. Перезвоним один раз в течение 15 минут в рабочее время и не передаём номер третьим лицам."
          : "Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных. Инженер напишет в мессенджер без спама и навязчивых звонков и не передаёт номер третьим лицам."}
      </p>
    </form>
  );
}
