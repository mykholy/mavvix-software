type PageIntroProps = {
  eyebrow?: string;
  title: string;
  text: string;
};

export function PageIntro({ eyebrow, title, text }: PageIntroProps) {
  return (
    <section className="relative overflow-hidden bg-surface-primary py-16 sm:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(37,99,235,0.22),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(20,184,166,0.14),transparent_24%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {eyebrow ? (
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-teal-300">{eyebrow}</p>
        ) : null}
        <h1 className="max-w-4xl text-4xl font-black tracking-tight text-white sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">{text}</p>
      </div>
    </section>
  );
}
