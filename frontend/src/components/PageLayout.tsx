import type { ReactNode } from "react";
import BackgroundFX from "./BackgroundFX";
import Navbar from "./Navbar";

// The frame of every logged-in page: background effects, the navbar and a centred area.
export default function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-deep">
      <BackgroundFX />
      <div className="relative mx-auto max-w-6xl px-6 pb-16">
        <Navbar />
        <main className="motion-safe:animate-rise">{children}</main>
      </div>
    </div>
  );
}
