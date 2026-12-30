import React from 'react';

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
  darkText?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  compact = false,
  darkText = true,
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="h-9 w-9 shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="dbcLogoGrad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="55%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
          <linearGradient id="dbcLogoSoft" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EEF2FF" />
            <stop offset="100%" stopColor="#ECFDF5" />
          </linearGradient>
        </defs>
        <path
          d="M32 3.5L56.5 17.5V46.5L32 60.5L7.5 46.5V17.5L32 3.5Z"
          fill="url(#dbcLogoSoft)"
          stroke="url(#dbcLogoGrad)"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="M19 22H26.5C31.2 22 34 25.2 34 32C34 38.8 31.2 42 26.5 42H19V22Z"
          stroke="url(#dbcLogoGrad)"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M36 22H42.5C45.3 22 47.2 23.6 47.2 26.3C47.2 28.4 45.8 30 43.8 30.6C46.3 31.2 48 33.1 48 35.9C48 39.4 45.5 42 41.8 42H36V22Z"
          stroke="url(#dbcLogoGrad)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M36 31H43" stroke="url(#dbcLogoGrad)" strokeWidth="3" strokeLinecap="round" />
      </svg>
      {!compact && (
        <div className="leading-tight">
          <span
            className={`block text-[15px] sm:text-base font-bold tracking-tight ${
              darkText ? 'text-ink' : 'text-white'
            }`}
          >
            Dibya Business Consultancy
          </span>
        </div>
      )}
    </div>
  );
};
