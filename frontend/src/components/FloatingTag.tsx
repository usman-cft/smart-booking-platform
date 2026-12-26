type FloatingTagProps = {
  label: string;
  dotClass: string; // Tailwind class for the little dot colour, e.g. "bg-pop"
  position: string; // Tailwind classes that place the tag, e.g. "left-[8%] top-[22%]"
  slow?: boolean; // floats a bit slower when true
};

// A small decorative pill that drifts up and down. Only shown on large screens.
export default function FloatingTag({
  label,
  dotClass,
  position,
  slow = false,
}: FloatingTagProps) {
  const animation = slow
    ? "motion-safe:animate-float-slow"
    : "motion-safe:animate-float";

  return (
    <div
      aria-hidden="true"
      className={`absolute hidden rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm backdrop-blur-md lg:block ${position} ${animation}`}
    >
      <span className={`mr-2 inline-block h-2 w-2 rounded-full ${dotClass}`} />
      {label}
    </div>
  );
}
