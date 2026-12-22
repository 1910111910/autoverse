import {useId, useState} from 'react';
import {CarFront} from 'lucide-react';
import {
  BasePaintTone,
  ColorFamily,
  IMAGE_BASE_TONES,
  IMAGE_MASKS,
} from '../data/types';

interface VehicleImageProps {
  src: string;
  alt: string;
  brand: string;
  model: string;
  paintHex?: string;
  colorFamily?: ColorFamily;
  className?: string;
}

function hexToRgbNormalized(hex: string): [number, number, number] {
  const cleaned = hex.replace('#', '');
  if (cleaned.length !== 6) return [0.5, 0.5, 0.5];
  return [
    parseInt(cleaned.slice(0, 2), 16) / 255,
    parseInt(cleaned.slice(2, 4), 16) / 255,
    parseInt(cleaned.slice(4, 6), 16) / 255,
  ];
}

function getLuminanceNormalization(baseTone: BasePaintTone): {
  amplitude: number;
  exponent: number;
  offset: number;
} {
  if (baseTone === 'dark') {
    return {amplitude: 1.55, exponent: 0.72, offset: 0.02};
  }
  if (baseTone === 'light') {
    return {amplitude: 0.82, exponent: 1.35, offset: 0};
  }
  return {amplitude: 1.12, exponent: 0.88, offset: 0.02};
}

function buildChannelTable(c: number, colorFamily?: ColorFamily): string {
  const isBlackOrObsidian = colorFamily === 'Black & Obsidian';
  const isWhiteOrPearl = colorFamily === 'White & Pearl';

  const stops = isBlackOrObsidian
    ? [
        c * 0.04,
        c * 0.35,
        c * 0.85,
        Math.min(1, c * 1.15 + 0.03),
        Math.min(1, c * 0.7 + 0.24),
        Math.min(1, c * 0.25 + 0.72),
      ]
    : isWhiteOrPearl
      ? [
          c * 0.14,
          c * 0.58,
          Math.min(1, c * 0.96),
          Math.min(1, c * 1.04),
          Math.min(1, c * 0.98 + 0.02),
          1,
        ]
      : [
          c * 0.06,
          c * 0.48,
          c * 0.96,
          Math.min(1, c * 1.18 + 0.03),
          Math.min(1, c * 0.62 + 0.38),
          Math.min(1, c * 0.18 + 0.82),
        ];

  return stops.map((v) => Math.max(0, Math.min(1, v)).toFixed(4)).join(' ');
}

export function VehicleImage({
  src,
  alt,
  brand,
  model,
  paintHex,
  colorFamily,
  className = '',
}: VehicleImageProps) {
  const [hasError, setHasError] = useState(false);
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const maskId = `car-mask-${safeId}`;
  const filterId = `car-paint-${safeId}`;

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#1b212e] via-[#12161f] to-[#0a0d13] text-[#a5aab5] ${className}`}
        role="img"
        aria-label={alt}
      >
        <CarFront
          className="mb-2 h-10 w-10 text-[#d5a84f]/70"
          strokeWidth={1.25}
        />
        <span className="text-xs tracking-wider text-[#d5a84f] uppercase">
          {brand}
        </span>
        <span className="mt-0.5 text-sm font-medium text-[#f4f3ef]">
          {model}
        </span>
      </div>
    );
  }

  const maskSrc = IMAGE_MASKS[src];
  const baseTone: BasePaintTone = IMAGE_BASE_TONES[src] ?? 'medium';
  const norm = getLuminanceNormalization(baseTone);
  const [r, g, b] = paintHex ? hexToRgbNormalized(paintHex) : [0, 0, 0];
  const rTable = paintHex ? buildChannelTable(r, colorFamily) : '';
  const gTable = paintHex ? buildChannelTable(g, colorFamily) : '';
  const bTable = paintHex ? buildChannelTable(b, colorFamily) : '';

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0c0f15]">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />

      {paintHex && maskSrc && (
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 896"
          preserveAspectRatio="xMidYMid slice"
          className={`pointer-events-none absolute inset-0 h-full w-full ${
            className.includes('group-hover:scale-[1.03]')
              ? 'transition-transform duration-300 group-hover:scale-[1.03]'
              : ''
          }`}
        >
          <defs>
            <mask
              id={maskId}
              maskUnits="userSpaceOnUse"
              maskContentUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="1200"
              height="896"
            >
              <image
                href={maskSrc}
                x="0"
                y="0"
                width="1200"
                height="896"
                preserveAspectRatio="xMidYMid slice"
              />
            </mask>

            <filter id={filterId} colorInterpolationFilters="sRGB">
              <feColorMatrix type="saturate" values="0" result="grayBody" />
              <feComponentTransfer in="grayBody" result="normBody">
                <feFuncR
                  type="gamma"
                  amplitude={norm.amplitude}
                  exponent={norm.exponent}
                  offset={norm.offset}
                />
                <feFuncG
                  type="gamma"
                  amplitude={norm.amplitude}
                  exponent={norm.exponent}
                  offset={norm.offset}
                />
                <feFuncB
                  type="gamma"
                  amplitude={norm.amplitude}
                  exponent={norm.exponent}
                  offset={norm.offset}
                />
              </feComponentTransfer>
              <feComponentTransfer in="normBody">
                <feFuncR type="table" tableValues={rTable} />
                <feFuncG type="table" tableValues={gTable} />
                <feFuncB type="table" tableValues={bTable} />
              </feComponentTransfer>
            </filter>
          </defs>

          <g mask={`url(#${maskId})`}>
            <image
              href={src}
              x="0"
              y="0"
              width="1200"
              height="896"
              preserveAspectRatio="xMidYMid slice"
              filter={`url(#${filterId})`}
            />
          </g>
        </svg>
      )}
    </div>
  );
}
