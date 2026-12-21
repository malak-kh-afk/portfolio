interface BrandMonogramProps {
  variant?: 'light' | 'dark';
  size?: number;
}

export function BrandMonogram({ variant = 'light', size = 40 }: BrandMonogramProps) {
  const isDark = variant === 'dark';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="MK Digital Studio Monogram"
      className="shrink-0"
    >
      <rect
        x="1"
        y="1"
        width="42"
        height="42"
        rx="4"
        stroke={isDark ? '#E9A8C5' : '#481B37'}
        strokeWidth="1.5"
        fill={isDark ? '#481B37' : '#FFF8FB'}
      />
      <path
        d="M10 31V13L18 24L26 13V31"
        stroke={isDark ? '#FFF8FB' : '#481B37'}
        strokeWidth="2.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M26 22L34 13"
        stroke={isDark ? '#E9A8C5' : '#C65387'}
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <path
        d="M27.5 20.5L34.5 31"
        stroke={isDark ? '#FFF8FB' : '#481B37'}
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <circle cx="34" cy="13" r="1.75" fill={isDark ? '#E9A8C5' : '#C65387'} />
    </svg>
  );
}
