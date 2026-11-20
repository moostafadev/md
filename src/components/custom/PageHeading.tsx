type PageHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHeading({
  eyebrow,
  title,
  description,
}: PageHeadingProps) {
  return (
    <header className="flex max-w-3xl flex-col gap-4">
      <p className="text-sm font-semibold text-primary">{eyebrow}</p>
      <h1 className="text-4xl font-bold leading-tight md:text-5xl">{title}</h1>
      <p className="text-base leading-8 text-muted-foreground md:text-lg">
        {description}
      </p>
    </header>
  );
}
