export function HeroBackground() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <div className="absolute inset-0 mask-[linear-gradient(to_bottom,#000_45%,transparent_100%)]">
        <div className="hero-grid absolute inset-0" />
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--foreground)_6%,transparent),transparent_65%)]" />

      <div className="hero-fade absolute inset-x-0 bottom-0 h-3/5 min-h-64" />
    </div>
  );
}
