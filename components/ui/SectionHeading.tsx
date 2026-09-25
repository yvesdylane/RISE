interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}

export function SectionHeading({ eyebrow, title, description, align = "center" }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={centered ? "max-w-2xl mx-auto text-center flex flex-col items-center gap-space-sm" : "flex flex-col gap-space-sm"}>
      {eyebrow ? (
        <span className="font-label-md text-label-md uppercase tracking-wider text-primary-container dark:text-primary-fixed font-bold">
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={`font-headline-lg text-headline-lg text-on-surface dark:text-inverse-on-surface ${
          centered ? "" : "max-w-2xl"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p className="font-body-lg text-body-lg text-on-surface-variant dark:text-outline-variant max-w-xl">
          {description}
        </p>
      ) : null}
    </div>
  );
}