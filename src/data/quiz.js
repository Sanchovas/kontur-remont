/** Данные и логика калькулятора сметы: 3 вопроса + 4-й шаг расчёта. */

export const AREA_MIN = 30;
export const AREA_MAX = 150;

export const HOUSING_TYPES = [
  {
    id: "concrete",
    name: "Новостройка (бетон)",
    shortName: "бетон",
    hint: "Монолит или кирпич без стяжки и штукатурки",
    workCoeff: 1.08,
    materialCoeff: 1.08,
    durationCoeff: 1.08,
  },
  {
    id: "whitebox",
    name: "Новостройка (White Box)",
    shortName: "White Box",
    hint: "Стяжка и штукатурка уже есть от застройщика",
    workCoeff: 1.0,
    materialCoeff: 1.0,
    durationCoeff: 1.0,
  },
  {
    id: "secondary",
    name: "Вторичный фонд (нужен демонтаж)",
    shortName: "вторичка с демонтажем",
    hint: "Демонтаж до основания, вывоз мусора, новые стояки",
    workCoeff: 1.17,
    materialCoeff: 1.17,
    durationCoeff: 1.16,
  },
];

export const TARIFFS = [
  {
    id: "basic",
    name: "Базовый",
    pricePerM2: 22000,
    materialsPerM2: 8800,
    daysPerM2: 0.5,
    fixedDays: 14,
    hint: "Для аренды и небольших квартир: ровные стены, надёжная электрика и сантехника по ГОСТ.",
  },
  {
    id: "capital",
    name: "Капитальный",
    pricePerM2: 30000,
    materialsPerM2: 12000,
    daysPerM2: 0.78,
    fixedDays: 15,
    hint: "Для постоянного проживания: больше точек электрики, коллекторная разводка, запас по нагрузке.",
  },
  {
    id: "designer",
    name: "Дизайнерский",
    pricePerM2: 38000,
    materialsPerM2: 15200,
    daysPerM2: 0.83,
    fixedDays: 17,
    hint: "Сложные решения: скрытые двери, сценарии света, крупноформатный керамогранит, подготовка Q3.",
  },
];

export const BATHROOM_OPTIONS = [
  { value: 1, label: "1 санузел", hint: "Стандарт для 1–2 комнат" },
  { value: 2, label: "2 санузла", hint: "+4% к работам, +5% к материалам, +7 дней" },
];

export const OPTIONS = [
  {
    id: "design",
    name: "Дизайн-проект",
    priceLabel: "+2 500 ₽/м²",
    workPerM2: 2500,
    materialPerM2: 0,
    days: 5,
    hint: "Планировка, чертежи, развёртки и ведомости отделки. Добавляет 5 дней на проектирование.",
  },
  {
    id: "procurement",
    name: "Закупка черновых материалов под ключ",
    priceLabel: "+1 600 ₽/м²",
    workPerM2: 1600,
    materialPerM2: 0,
    days: 0,
    hint: "Сервис закупки: поставщики, доставка, подъём и приёмка. Сами материалы считаются отдельно.",
  },
  {
    id: "sound",
    name: "Шумоизоляция потолка и стен",
    priceLabel: "+2 200 ₽/м² + 650 ₽/м² материалы",
    workPerM2: 2200,
    materialPerM2: 650,
    days: 4,
    hint: "Каркас, акустическая вата, виброподвесы. Добавляет 4 дня к сроку работ.",
  },
];

export const QUIZ_AREA_PRESETS = [
  { label: "Студия", area: 36 },
  { label: "1-к", area: 45 },
  { label: "2-к", area: 64 },
  { label: "3-к", area: 85 },
];

export const QUIZ_DEFAULTS = {
  housingId: "whitebox",
  area: 64,
  bathrooms: 1,
  tariffId: "capital",
  options: [],
};

export const QUIZ_STEP_TITLES = ["Тип жилья", "Площадь и санузлы", "Уровень ремонта и опции", "Расчёт и заявка"];

export function getHousing(id) {
  return HOUSING_TYPES.find((item) => item.id === id) ?? HOUSING_TYPES[1];
}

export function getTariff(id) {
  return TARIFFS.find((item) => item.id === id) ?? TARIFFS[1];
}

export function getOption(id) {
  return OPTIONS.find((item) => item.id === id) ?? null;
}

function round1000(value) {
  return Math.round(value / 1000) * 1000;
}

/**
 * Ориентировочный расчёт.
 * Работы: площадь × ставка тарифа × коэффициент типа жилья + второй санузел + опции.
 * Материалы: площадь × норматив материалов × коэффициент типа жилья + второй санузел + шумоизоляция.
 * Срок: площадь × темп работ + фиксированный организационный запас, с поправкой на тип жилья и опции.
 * Каждая строка округляется до 1 000 ₽, поэтому итог всегда равен сумме строк.
 */
export function calculateEstimate({ housingId, area, bathrooms, tariffId, options }) {
  const housing = getHousing(housingId);
  const tariff = getTariff(tariffId);
  const areaValue = Math.min(AREA_MAX, Math.max(AREA_MIN, Number(area) || QUIZ_DEFAULTS.area));
  const activeOptions = OPTIONS.filter((option) => options.includes(option.id));
  const has = (id) => activeOptions.some((option) => option.id === id);

  // --- Работы ---
  const baseWorksRaw = areaValue * tariff.pricePerM2 * housing.workCoeff;
  const workLines = [
    {
      label: `Работы: ${areaValue} м² × ${new Intl.NumberFormat("ru-RU").format(tariff.pricePerM2)} ₽/м² × ${String(housing.workCoeff)
        .replace(".", ",")} (${housing.shortName})`,
      value: round1000(baseWorksRaw),
    },
  ];

  if (bathrooms === 2) {
    workLines.push({ label: "Второй санузел: +4% к работам", value: round1000(baseWorksRaw * 0.04) });
  }

  activeOptions.forEach((option) => {
    if (option.workPerM2 > 0) {
      workLines.push({
        label: `${option.name}: ${areaValue} м² × ${new Intl.NumberFormat("ru-RU").format(option.workPerM2)} ₽/м²`,
        value: round1000(areaValue * option.workPerM2),
      });
    }
  });

  // --- Черновые материалы (~40% от стоимости работ, с тем же коэффициентом типа жилья) ---
  const baseMaterialsRaw = areaValue * tariff.materialsPerM2 * housing.materialCoeff;
  const materialLines = [
    {
      label: `Материалы: ${areaValue} м² × ${new Intl.NumberFormat("ru-RU").format(tariff.materialsPerM2)} ₽/м² × ${String(
        housing.materialCoeff
      ).replace(".", ",")} (${housing.shortName})`,
      value: round1000(baseMaterialsRaw),
    },
  ];

  if (bathrooms === 2) {
    materialLines.push({ label: "Второй санузел: +5% к материалам", value: round1000(baseMaterialsRaw * 0.05) });
  }

  activeOptions.forEach((option) => {
    if (option.materialPerM2 > 0) {
      materialLines.push({
        label: `${option.name}: материалы ${areaValue} м² × ${new Intl.NumberFormat("ru-RU").format(option.materialPerM2)} ₽/м²`,
        value: round1000(areaValue * option.materialPerM2),
      });
    }
  });

  const works = workLines.reduce((sum, line) => sum + line.value, 0);
  const materials = materialLines.reduce((sum, line) => sum + line.value, 0);
  const total = works + materials;
  const perM2 = Math.round(total / areaValue / 100) * 100;

  const extraDays =
    (bathrooms === 2 ? 7 : 0) + activeOptions.reduce((sum, option) => sum + option.days, 0);
  const days = Math.round((areaValue * tariff.daysPerM2 + tariff.fixedDays) * housing.durationCoeff + extraDays);

  return {
    housing,
    tariff,
    options: activeOptions,
    area: areaValue,
    bathrooms,
    works,
    materials,
    total,
    perM2,
    days,
    workLines,
    materialLines,
    hasDesign: has("design"),
    hasProcurement: has("procurement"),
    hasSound: has("sound"),
  };
}
