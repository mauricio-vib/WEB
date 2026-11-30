import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  size = 'md',
}) => {
  const isDark = variant === 'dark';
  const iconSizeClass = size === 'sm' ? 'w-10 h-10' : 'w-11 h-11';

  return (
    <div className="flex items-center gap-2.5 shrink-0">
      <div
        className={`${iconSizeClass} rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 duration-200 ${
          isDark
            ? 'bg-white p-1 shadow-sm ring-1 ring-white/25'
            : 'bg-white p-0.5 ring-1 ring-[#37718E]/20 shadow-2xs'
        }`}
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          role="img"
          aria-label="Logotip Pisoteca Tarragona"
        >
          {/* Pitched Industrial Warehouse Roof + Monitor Vent (#37718E) */}
          <path
            d="M42 10H47V16.8L42 13.7V10Z"
            fill="#254E70"
          />
          <path
            d="M32 6L58 21.8C58.7 22.2 58.9 23.1 58.4 23.8L56.6 26.2C56.1 26.8 55.2 27 54.5 26.5L32 12.6L9.5 26.5C8.8 27 7.9 26.8 7.4 26.2L5.6 23.8C5.1 23.1 5.3 22.2 6 21.8L32 6Z"
            fill="#37718E"
          />

          {/* Central Arched "T" for Tarragona (#C33C54) */}
          <path
            d="M11 25.5C23.5 18.2 40.5 18.2 53 25.5V32.2C45.8 28.4 40.2 27.2 35.8 27.2V55H39.5V58.5H24.5V55H28.2V27.2C23.8 27.2 18.2 28.4 11 32.2V25.5Z"
            fill="#C33C54"
          />

          {/* Left Warehouse Wing (#254E70) with Clerestory & Ribbed Loading Dock (#37718E) */}
          <path
            d="M13 33.8L25.5 30.2V55H27V58.5H10.5V55H13V33.8Z"
            fill="#254E70"
          />
          {/* Left Clerestory Industrial Ribbon Window */}
          <rect x="15.2" y="34.8" width="8.2" height="3.2" rx="0.6" fill="#FFFFFF" />
          {/* Left Warehouse Sectional Loading Bay Door */}
          <rect x="15.2" y="42" width="8.2" height="13" rx="0.6" fill="#FFFFFF" />
          <rect x="16" y="43" width="6.6" height="2" fill="#37718E" />
          <rect x="16" y="46" width="6.6" height="2" fill="#37718E" />
          <rect x="16" y="49" width="6.6" height="2" fill="#37718E" />
          <rect x="16" y="52" width="6.6" height="2.2" fill="#37718E" />

          {/* Right Warehouse Wing (#254E70) with Clerestory & Ribbed Loading Dock (#37718E) */}
          <path
            d="M51 33.8L38.5 30.2V55H37V58.5H53.5V55H51V33.8Z"
            fill="#254E70"
          />
          {/* Right Clerestory Industrial Ribbon Window */}
          <rect x="40.6" y="34.8" width="8.2" height="3.2" rx="0.6" fill="#FFFFFF" />
          {/* Right Warehouse Sectional Loading Bay Door */}
          <rect x="40.6" y="42" width="8.2" height="13" rx="0.6" fill="#FFFFFF" />
          <rect x="41.4" y="43" width="6.6" height="2" fill="#37718E" />
          <rect x="41.4" y="46" width="6.6" height="2" fill="#37718E" />
          <rect x="41.4" y="49" width="6.6" height="2" fill="#37718E" />
          <rect x="41.4" y="52" width="6.6" height="2.2" fill="#37718E" />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`text-base sm:text-lg font-extrabold tracking-tight whitespace-nowrap ${
            isDark ? 'text-white' : 'text-[#254E70]'
          }`}
        >
          PISOTECA
        </span>
        <span
          className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-widest whitespace-nowrap flex items-center gap-1 ${
            isDark ? 'text-sky-200' : 'text-[#C33C54]'
          }`}
        >
          <span
            className={`inline-block w-1.5 h-1.5 rounded-full ${
              isDark ? 'bg-[#C33C54]' : 'bg-[#37718E]'
            }`}
          />
          Industrial Tarragona
        </span>
      </div>
    </div>
  );
};
