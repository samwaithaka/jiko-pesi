interface JikoPesiLogoProps {
  variant?: 'light' | 'dark';
}

export function JikoPesiLogo({variant = 'light'}: JikoPesiLogoProps) {
  const textColor = variant === 'dark' ? 'text-[#FAF7F2]' : 'text-[#1F1D1A]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Warm orange-themed rounded emblem */}
        <rect width="36" height="36" rx="9" fill="#EA580C" />
        {/* Stylized flame */}
        <path
          d="M18 6.5C18 6.5 21.8 10.1 21.8 13.1C21.8 15.2 20.1 16.8 18 16.8C15.9 16.8 14.2 15.2 14.2 13.1C14.2 11.4 15.3 9.7 16.4 8.5C16.6 9.8 17.3 10.6 18 10.6C18.5 10.6 18.8 9.9 18 6.5Z"
          fill="#FFF7ED"
        />
        {/* Cylindrical Jiko Pesi stove silhouette */}
        <path
          d="M10.5 18.5H25.5V27.2C25.5 28.1 24.8 28.8 23.9 28.8H12.1C11.2 28.8 10.5 28.1 10.5 27.2V18.5Z"
          fill="#FFF7ED"
        />
        {/* Side handles */}
        <path
          d="M8.2 20.5H10.5V23.2H8.2C7.7 23.2 7.4 22.9 7.4 22.4V21.3C7.4 20.8 7.7 20.5 8.2 20.5Z"
          fill="#FED7AA"
        />
        <path
          d="M25.5 20.5H27.8C28.3 20.5 28.6 20.8 28.6 21.3V22.4C28.6 22.9 28.3 23.2 27.8 23.2H25.5V20.5Z"
          fill="#FED7AA"
        />
        {/* Front firebox opening */}
        <rect x="14.5" y="22.5" width="7" height="4.2" rx="1" fill="#EA580C" />
        {/* Airflow dots */}
        <circle cx="12.5" cy="27.2" r="0.65" fill="#EA580C" />
        <circle cx="15.2" cy="27.2" r="0.65" fill="#EA580C" />
        <circle cx="20.8" cy="27.2" r="0.65" fill="#EA580C" />
        <circle cx="23.5" cy="27.2" r="0.65" fill="#EA580C" />
      </svg>
      <span
        className={`font-display text-lg font-bold tracking-tight ${textColor}`}
      >
        Jiko Pesi
      </span>
    </span>
  );
}
