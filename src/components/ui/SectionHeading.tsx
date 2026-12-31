interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className = "",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  const eyebrowColor = theme === "dark" ? "text-sandstone" : "text-bronze";
  const titleColor = theme === "dark" ? "text-ivory" : "text-charcoal";
  const descColor =
    theme === "dark" ? "text-sandstone/85" : "text-charcoal/75";

  return (
    <div className={`max-w-3xl ${alignClass} ${className}`}>
      <p
        className={`font-sans text-[10.5px] sm:text-[11px] uppercase tracking-[0.22em] font-medium mb-3.5 ${eyebrowColor}`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-serif text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.12] tracking-[-0.015em] ${titleColor}`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 sm:mt-5 font-sans text-sm sm:text-base leading-[1.78] font-light ${descColor}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
