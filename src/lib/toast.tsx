// src/lib/toast.tsx
import { toast } from "react-toastify";
import { FaCircleCheck, FaCircleXmark } from "react-icons/fa6";

const variants = {
  success: {
    Icon: FaCircleCheck,
    iconWrap: "bg-primary-100 text-primary-600",
    bar: "bg-primary-600!",
  },
  error: {
    Icon: FaCircleXmark,
    iconWrap: "bg-red-100 text-red-600",
    bar: "bg-red-500!",
  },
};

function ToastCard({
  variant,
  title,
  message,
}: {
  variant: keyof typeof variants;
  title: string;
  message?: string;
}) {
  const { Icon, iconWrap } = variants[variant];
  return (
    <div className="flex items-start gap-3 p-4">
      <div
        className={`size-10 shrink-0 rounded-full flex items-center justify-center ${iconWrap}`}
      >
        <Icon aria-hidden />
      </div>
      <div className="min-w-0">
        <p className="font-semibold text-gray-900">{title}</p>
        {message && <p className="text-sm text-gray-600 mt-0.5">{message}</p>}
      </div>
    </div>
  );
}

const base = {
  icon: false as const,
  className: "rounded-xl! p-0! shadow-lg! overflow-hidden! min-h-0!",
};

export const showSuccess = (title: string, message?: string) =>
  toast(<ToastCard variant="success" title={title} message={message} />, {
    ...base,
    progressClassName: variants.success.bar,
  });

export const showError = (title: string, message?: string) =>
  toast(<ToastCard variant="error" title={title} message={message} />, {
    ...base,
    progressClassName: variants.error.bar,
  });
