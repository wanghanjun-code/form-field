import { useId } from 'react';
import type { ProductKind, Technique } from '@/lib/catalog';
export type Logo = { dataUrl: string; x: number; y: number; size: number };

export function ProductArt({
  kind = 'nfc',
  color = '#355c4d',
  logo = null,
  technique = 'screen',
  showArea = false,
  ...rest
}: {
  kind?: ProductKind;
  color?: string;
  logo?: Logo | null;
  technique?: Technique;
  showArea?: boolean;
} & React.SVGProps<SVGSVGElement>) {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 600 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Concept illustration of a ${
        kind === 'nfc'
          ? 'desktop NFC stand'
          : kind === 'dock'
          ? 'magnetic phone stand'
          : 'USB-C cable'
      }`}
      {...rest}
    >
      <defs>
        <linearGradient
          id={`${id}-face`}
          x1="150"
          y1="200"
          x2="440"
          y2="300"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor={color} />
          <stop offset=".45" stopColor={color} />
          <stop offset="1" stopColor="#111" stopOpacity=".65" />
        </linearGradient>
        <linearGradient
          id={`${id}-shine`}
          x1="160"
          y1="140"
          x2="420"
          y2="450"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="white" stopOpacity=".2" />
          <stop offset=".5" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="black" stopOpacity=".2" />
        </linearGradient>
        <linearGradient id={`${id}-metal`}>
          <stop stopColor="#9a9d98" />
          <stop offset=".35" stopColor="#e3e5df" />
          <stop offset=".6" stopColor="#a8aca5" />
          <stop offset="1" stopColor="#656c65" />
        </linearGradient>
        <filter id={`${id}-shadow`} x="-50%" y="-100%" width="200%" height="300%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id={`${id}-engrave`}>
          <feColorMatrix type="matrix" values="0 0 0 0 .76 0 0 0 0 .79 0 0 0 0 .72 0 0 0 1 0" />
        </filter>
      </defs>
      <ellipse
        cx="305"
        cy="514"
        rx="170"
        ry="19"
        fill="#152a23"
        opacity=".2"
        filter={`url(#${id}-shadow)`}
      />
      {kind === 'nfc' && (
        <>
          <path d="M199 409H401L457 487Q459 506 435 510H167Q143 508 145 491Z" fill={color} />
          <path
            d="M199 409H401L457 487Q459 497 435 501H167Q143 500 145 491Z"
            fill={`url(#${id}-shine)`}
          />
          <path d="M274 380H335L356 483H251Z" fill={color} />
          <path d="M274 380H335L356 483H251Z" fill="black" opacity=".24" />
          <rect x="174" y="114" width="270" height="327" rx="29" fill="#182820" />
          <rect x="162" y="108" width="270" height="327" rx="29" fill={color} />
          <rect x="162" y="108" width="270" height="327" rx="29" fill={`url(#${id}-shine)`} />
          <rect
            x="165"
            y="111"
            width="264"
            height="321"
            rx="27"
            stroke="white"
            strokeOpacity=".17"
          />
          <g stroke="#f0f4e7" strokeWidth="2.5" strokeLinecap="round" opacity=".72">
            <path d="M284 165q11 11 0 22m10-28q17 17 0 34m10-40q23 23 0 46" />
            <path d="M277 172q4 4 0 8" />
          </g>
          {!logo && (
            <>
              <text
                x="297"
                y="284"
                textAnchor="middle"
                fill="#f0f2e9"
                fontFamily="Georgia, serif"
                fontSize="29"
              >
                your brand.
              </text>
              <text
                x="297"
                y="370"
                textAnchor="middle"
                fill="#edf2e3"
                opacity=".65"
                fontFamily="Arial, sans-serif"
                fontSize="10"
                letterSpacing="3"
              >
                TAP TO CONNECT
              </text>
            </>
          )}
        </>
      )}
      {kind === 'dock' && (
        <>
          <ellipse cx="301" cy="483" rx="134" ry="37" fill="#232d29" />
          <ellipse cx="301" cy="475" rx="134" ry="37" fill={color} />
          <ellipse cx="301" cy="475" rx="134" ry="37" fill={`url(#${id}-shine)`} />
          <path d="M275 267h57v201q-27 14-57 0Z" fill={color} />
          <path d="M315 265h18v203l-18 6Z" fill="black" opacity=".25" />
          <circle cx="304" cy="239" r="112" fill="#202a25" />
          <circle cx="296" cy="232" r="112" fill={color} />
          <circle cx="296" cy="232" r="111" fill={`url(#${id}-shine)`} />
          <circle cx="296" cy="232" r="83" stroke="#e4ebe2" strokeOpacity=".3" strokeWidth="3" />
          {!logo && (
            <text
              x="296"
              y="241"
              textAnchor="middle"
              fill="#edf2e3"
              fontFamily="Georgia, serif"
              fontSize="23"
            >
              your brand.
            </text>
          )}
        </>
      )}
      {kind === 'cable' && (
        <>
          <g strokeLinecap="round">
            <path
              d="M207 168C50 168 60 444 274 440C512 437 520 167 340 167C137 167 140 388 294 389C447 389 429 219 313 218C208 217 206 336 288 340"
              stroke="#222c26"
              strokeWidth="24"
            />
            <path
              d="M207 163C50 163 60 439 274 435C512 432 520 162 340 162C137 162 140 383 294 384C447 384 429 214 313 213C208 212 206 331 288 335"
              stroke={color}
              strokeWidth="22"
            />
            <path
              d="M207 159C50 159 60 435 274 431C512 428 520 158 340 158C137 158 140 379 294 380C447 380 429 210 313 209C208 208 206 327 288 331"
              stroke="white"
              strokeOpacity=".2"
              strokeWidth="4"
              strokeDasharray="2 4"
            />
          </g>
          <rect x="188" y="131" width="75" height="54" rx="10" fill={color} />
          <rect x="249" y="141" width="37" height="33" rx="5" fill={`url(#${id}-metal)`} />
          <rect x="273" y="146" width="8" height="23" rx="3" fill="#343a35" />
          <rect x="283" y="307" width="63" height="51" rx="10" fill={color} />
          <rect x="336" y="316" width="35" height="32" rx="5" fill={`url(#${id}-metal)`} />
          <rect x="224" y="276" width="152" height="65" rx="12" fill={color} />
          <rect x="224" y="276" width="152" height="65" rx="12" fill={`url(#${id}-shine)`} />
          {!logo && (
            <text
              x="300"
              y="315"
              textAnchor="middle"
              fill="#f6f0e9"
              fontFamily="Georgia, serif"
              fontSize="19"
            >
              your brand.
            </text>
          )}
        </>
      )}
      {logo && (
        <image
          href={logo.dataUrl}
          x={logo.x - logo.size / 2}
          y={logo.y - logo.size / 2}
          width={logo.size}
          height={logo.size}
          preserveAspectRatio="xMidYMid meet"
          filter={technique === 'laser' ? `url(#${id}-engrave)` : undefined}
          style={{ pointerEvents: 'none' }}
        />
      )}
      {showArea && (
        <rect
          x={kind === 'cable' ? 228 : 222}
          y={kind === 'nfc' ? 215 : kind === 'dock' ? 188 : 280}
          width={kind === 'cable' ? 144 : 150}
          height={kind === 'nfc' ? 135 : kind === 'dock' ? 90 : 56}
          rx="4"
          stroke="white"
          opacity=".5"
          strokeDasharray="5 5"
        />
      )}
    </svg>
  );
}
