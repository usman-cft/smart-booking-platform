import type { ReactNode } from "react";

type PrimaryButtonProps = {
  children: ReactNode;
  loading?: boolean;
  loadingText?: string;
  type?: "submit" | "button";
  onClick?: () => void;
};

// The main call-to-action: a red pill with a round arrow on the right.
export default function PrimaryButton({
  children,
  loading = false,
  loadingText = "Please wait...",
  type = "submit",
  onClick,
}: PrimaryButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading}
      className="group flex w-full items-center justify-between rounded-full bg-pop py-2 pl-7 pr-2 text-lg font-semibold text-white transition hover:bg-pop-dark disabled:opacity-60"
    >
      <span>{loading ? loadingText : children}</span>
      <span
        aria-hidden="true"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy transition group-hover:translate-x-1"
      >
        →
      </span>
    </button>
  );
}
