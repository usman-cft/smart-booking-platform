// Decorative background: glowing blurred shapes, a dot grid and a big watermark.
// It is only for looks, so everything is hidden from screen readers.
export default function BackgroundFX() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-royal/70 blur-3xl motion-safe:animate-float" />
      <div className="absolute -bottom-48 -right-32 h-[30rem] w-[30rem] rounded-full bg-pop/25 blur-3xl motion-safe:animate-float-slow" />
      <div className="absolute inset-0 opacity-[0.18] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:28px_28px]" />
      <span className="absolute bottom-[-4vw] left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[24vw] uppercase leading-none text-white/[0.035]">
        OneMore
      </span>
    </div>
  );
}
