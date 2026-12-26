import type { ReactNode } from "react";

// Friendly message shown when a list has nothing in it yet.
export default function EmptyState({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-[1.75rem] border border-dashed border-white/20 px-6 py-14 text-center text-white/60">
      {children}
    </div>
  );
}
