/** Простые бренд-иконки мессенджеров (в lucide бренд-иконок нет). */

export function TelegramIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M21.94 4.31 18.9 19.4c-.23 1.02-.84 1.27-1.7.79l-4.7-3.47-2.27 2.19c-.25.25-.46.46-.94.46l.33-4.75 8.6-7.77c.37-.33-.08-.52-.58-.19L6.98 13.03 2.3 11.59c-1.02-.32-1.04-1.02.21-1.51l18.06-6.96c.85-.31 1.6.21 1.37 1.19Z" />
    </svg>
  );
}

export function MaxIcon({ className = "h-[18px] w-[18px]" }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.5 2.5C18.2 2.5 22 6.6 22 11.8C22 17.2 17.8 21.2 12.2 21.2C10.4 21.2 8.7 20.8 7.3 20.1C6.1 20.7 4.6 21.2 3.8 21.1C3.2 21.0 3.0 20.5 3.1 19.7C3.2 18.6 3.5 17.2 3.6 16.3C2.9 14.9 2.5 13.3 2.5 11.6C2.5 6.4 6.8 2.5 12.5 2.5ZM12.6 7.2C9.1 7.2 6.5 9.2 6.5 12.2C6.5 13.6 6.6 15.1 6.9 16.2C7.0 16.7 7.4 16.9 7.8 16.7L9.3 15.7C10.2 16.3 11.3 16.6 12.5 16.6C15.4 16.6 17.6 14.6 17.6 11.9C17.6 9.3 15.6 7.2 12.6 7.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export const MESSENGERS = [
  {
    id: "telegram",
    name: "Telegram",
    Icon: TelegramIcon,
    accent: "text-[#2AABEE]",
    ring: "border-[#2AABEE]/40 bg-[#2AABEE]/10",
  },
  {
    id: "max",
    name: "MAX",
    Icon: MaxIcon,
    accent: "text-[#5B5CE6]",
    ring: "border-[#5B5CE6]/40 bg-[#5B5CE6]/10",
  },
];

export function getMessengerName(id) {
  return MESSENGERS.find((messenger) => messenger.id === id)?.name ?? "Telegram";
}
