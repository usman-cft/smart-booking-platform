type PageHeaderProps = {
  title: string;
  subtitle?: string;
};

// Big page title in the display font, with a short line under it.
export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="mb-8 mt-4">
      <h1 className="font-display text-5xl uppercase leading-none sm:text-6xl">
        {title}
      </h1>
      {subtitle && <p className="mt-3 max-w-xl text-lg text-white/60">{subtitle}</p>}
    </div>
  );
}
