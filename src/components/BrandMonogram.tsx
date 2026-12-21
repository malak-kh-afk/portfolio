interface BrandMonogramProps {
  size?: number;
}

export function BrandMonogram({ size = 40 }: BrandMonogramProps) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}assets/brand/mk-orbital-logo.webp`}
      alt="MK Digital Studio logo"
      width={Math.round(size * 1.45)}
      height={size}
      fetchPriority="high"
      decoding="async"
      className="shrink-0 rounded-xs object-cover"
    />
  );
}
