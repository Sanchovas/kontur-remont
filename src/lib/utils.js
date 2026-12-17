/** Небольшие утилиты, используемые во всём лендинге. */

export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

/** 1920000 -> "1 920 000 ₽" */
export function formatPrice(value) {
  const rounded = Math.round(Number(value) || 0);
  const sign = rounded < 0 ? "−" : "";
  return `${sign}${formatNumber(Math.abs(rounded))} \u20BD`;
}

/** 1920000 -> "1 920 000" */
export function formatNumber(value) {
  return new Intl.NumberFormat("ru-RU").format(Math.round(Number(value) || 0));
}

/** 0.72 -> "0,72" */
export function formatDecimal(value, digits = 2) {
  return Number(value).toFixed(digits).replace(".", ",");
}

/** 64000 -> "64 000" (для цен за м² без значка рубля) */
export function formatRate(value) {
  return formatNumber(value);
}

/** Маска российского телефона: +7 (999) 123-45-67 */
export function formatPhone(input) {
  let digits = String(input ?? "").replace(/\D/g, "");
  if (digits.startsWith("8")) digits = `7${digits.slice(1)}`;
  if (digits && !digits.startsWith("7")) digits = `7${digits}`;
  digits = digits.slice(0, 11);

  const rest = digits.slice(1);
  if (!rest.length) return digits ? "+7" : "";
  if (rest.length <= 3) return `+7 (${rest}`;
  if (rest.length <= 6) return `+7 (${rest.slice(0, 3)}) ${rest.slice(3)}`;
  if (rest.length <= 8) return `+7 (${rest.slice(0, 3)}) ${rest.slice(3, 6)}-${rest.slice(6)}`;
  return `+7 (${rest.slice(0, 3)}) ${rest.slice(3, 6)}-${rest.slice(6, 8)}-${rest.slice(8, 10)}`;
}

export function isValidPhone(value) {
  return String(value ?? "").replace(/\D/g, "").length === 11;
}

export function isValidName(value) {
  return String(value ?? "").trim().length >= 2;
}

/** Плавный скролл к секции по id. */
export function scrollToId(id) {
  const element = document.getElementById(id);
  if (!element) return;
  element.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** Имитация отправки формы на бэкенд. */
export function submitLead(payload) {
  // eslint-disable-next-line no-console
  console.info("[КОНТУР // РЕМОНТ] Заявка отправлена:", payload);
  return new Promise((resolve) => setTimeout(resolve, 900));
}
