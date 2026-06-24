type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "start" | "center";
};

export function SectionHeader({ eyebrow, title, text, align = "start" }: SectionHeaderProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-teal-300">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      {text ? <p className="mt-4 text-base leading-8 text-slate-300 sm:text-lg">{text}</p> : null}
    </div>
  );
}
