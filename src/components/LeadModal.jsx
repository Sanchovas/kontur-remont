import { CalendarCheck } from "lucide-react";
import Modal from "./Modal";
import LeadForm from "./LeadForm";

/** Модалка вызова инженера / обсуждения похожего ремонта. */
export default function LeadModal({ open, onClose, title, subtitle, presetProject = null }) {
  return (
    <Modal open={open} onClose={onClose} size="lg" labelledBy="lead-modal-title">
      <div className="px-5 pb-6 pt-7 sm:px-8 sm:pb-8 sm:pt-9">
        <div className="mb-6 flex items-start gap-4 pr-10">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent">
            <CalendarCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 id="lead-modal-title" className="text-[22px] leading-tight sm:text-2xl">
              {title ?? "Вызвать инженера"}
            </h2>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
              {subtitle ??
                "Бесплатный выезд по Москве и МО в течение 24 часов: лазерный замер, проверка инженерии и предварительная смета на месте."}
            </p>
          </div>
        </div>

        <LeadForm
          presetProject={presetProject}
          source={presetProject ? "Модалка: хочу такой же ремонт" : "Модалка: вызвать инженера"}
          submitLabel={presetProject ? "Хочу такой же ремонт" : "Вызвать инженера бесплатно"}
        />
      </div>
    </Modal>
  );
}
