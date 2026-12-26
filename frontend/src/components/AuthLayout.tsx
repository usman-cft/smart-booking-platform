import type { ReactNode } from "react";
import BackgroundFX from "./BackgroundFX";
import FloatingTag from "./FloatingTag";

type AuthLayoutProps = {
  children: ReactNode; // the form (or any content) shown inside the glass card
  footer?: ReactNode; // small line under the card, e.g. a link to another page
};

// The shared look of the login, register and home screens:
// background effects, the OneMore name, the big headline and a glass card.
// On short screens the sizes shrink a little so nothing needs scrolling.
export default function AuthLayout({ children, footer }: AuthLayoutProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-deep px-6 py-6">
      <BackgroundFX />
      <FloatingTag
        label="Padel · 2 left"
        dotClass="bg-pop"
        position="left-[8%] top-[22%]"
      />
      <FloatingTag
        label="Football · Sunday"
        dotClass="bg-sky-300"
        position="bottom-[24%] right-[9%]"
        slow
      />

      <div className="relative w-full max-w-md motion-safe:animate-rise">
        <p className="text-center font-display text-2xl uppercase tracking-[0.3em] text-white/80 [@media(max-height:820px)]:text-xl">
          OneMore
        </p>

        <h1 className="mt-6 text-center font-display text-7xl uppercase leading-[0.95] sm:text-8xl [@media(max-height:820px)]:mt-3 [@media(min-height:701px)_and_(max-height:820px)]:text-6xl [@media(min-height:701px)_and_(max-height:820px)]:sm:text-6xl [@media(max-height:700px)]:text-5xl [@media(max-height:700px)]:sm:text-5xl">
          Need one
          <br />
          <span className="text-pop">more?</span>
        </h1>

        <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 shadow-2xl shadow-black/40 backdrop-blur-xl [@media(max-height:820px)]:mt-5 [@media(max-height:820px)]:p-6">
          {children}
        </div>

        {footer && (
          <p className="mt-8 text-center text-sm text-white/50 [@media(max-height:820px)]:mt-4">
            {footer}
          </p>
        )}
      </div>
    </main>
  );
}
