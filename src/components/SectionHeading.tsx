import Reveal from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <Reveal className={`max-w-2xl mb-14 ${alignClass}`}>
      <p className="text-sunset font-semibold text-xs uppercase tracking-[0.3em] mb-3">{eyebrow}</p>
      <h2 className={`font-heading text-3xl md:text-4xl font-semibold ${light ? "text-sand" : "text-ocean"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed ${light ? "text-sand/70" : "text-ink/60"}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
