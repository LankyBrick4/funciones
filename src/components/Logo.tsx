interface LogoProps {
  /** Muestra solo el símbolo. */
  markOnly?: boolean;
  size?: number;
}

/** Logotipo original: plano cartesiano, curva y punto sobre la gráfica, junto al nombre. */
export function Logo({ markOnly = false, size = 40 }: LogoProps) {
  return (
    <span className="logo">
      <svg
        className="logo-mark"
        width={size}
        height={size}
        viewBox="0 0 64 64"
        role="img"
        aria-label={markOnly ? 'Funciona!' : undefined}
        aria-hidden={markOnly ? undefined : true}
        focusable="false"
      >
        <rect width="64" height="64" rx="16" fill="#6d28d9" />
        <path
          d="M10 50 H56 M14 8 V54"
          stroke="#ffffff"
          strokeOpacity=".4"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M12 46 C 24 46, 26 18, 36 18 S 46 40, 54 14"
          stroke="#bef264"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="36" cy="18" r="5" fill="#fb923c" stroke="#ffffff" strokeWidth="2" />
      </svg>
      {!markOnly && (
        <span className="logo-word">
          <span className="logo-name">
            Funciona<span className="logo-bang">!</span>
          </span>
          <span className="logo-sub" aria-hidden="true">
            f(x) = aprender
          </span>
        </span>
      )}
    </span>
  );
}
