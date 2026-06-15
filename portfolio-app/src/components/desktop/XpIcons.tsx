import React from 'react';

/**
 * Windows XP (Luna) style desktop icons, hand drawn as SVG.
 *
 * Style rules taken from the original XP icon guidelines:
 *  - 48x48 canvas, objects drawn slightly from above / left
 *  - saturated gradients, glossy highlights, soft bevels
 *  - outlines are a dark tint of the object colour, never pure black
 */

export interface XpIconProps {
    size?: number;
    className?: string;
    style?: React.CSSProperties;
}

const svgProps = (size: number, className?: string, style?: React.CSSProperties) => ({
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    xmlns: 'http://www.w3.org/2000/svg',
    className,
    style,
});

/* ------------------------------------------------------------------ *
 * Selection tint filter.
 * XP blends a selected icon 50/50 with the Luna highlight (#316AC5).
 * feColorMatrix keeps the alpha channel, so only painted pixels tint.
 * Render this once per page.
 * ------------------------------------------------------------------ */
export function XpIconFilterDefs() {
    return (
        <svg
            aria-hidden="true"
            focusable="false"
            width="0"
            height="0"
            style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}
        >
            <defs>
                <filter id="xpSelectTint" colorInterpolationFilters="sRGB">
                    <feColorMatrix
                        type="matrix"
                        values="0.5 0 0 0 0.096
                                0 0.5 0 0 0.208
                                0 0 0.5 0 0.386
                                0 0 0 1 0"
                    />
                </filter>
            </defs>
        </svg>
    );
}

/* ------------------------------------------------------------------ *
 * My Computer — CRT monitor with the classic blue screen
 * ------------------------------------------------------------------ */
export function XpMyComputer({ size = 48, className, style }: XpIconProps) {
    return (
        <svg {...svgProps(size, className, style)}>
            <defs>
                <linearGradient id="mcCase" x1="0" y1="0" x2="0.35" y2="1">
                    <stop offset="0" stopColor="#ffffff" />
                    <stop offset="0.42" stopColor="#e2e8ec" />
                    <stop offset="0.55" stopColor="#c5ced6" />
                    <stop offset="1" stopColor="#96a2ad" />
                </linearGradient>
                <linearGradient id="mcScreen" x1="0" y1="0" x2="0.6" y2="1">
                    <stop offset="0" stopColor="#6fb4ef" />
                    <stop offset="0.45" stopColor="#2277cd" />
                    <stop offset="1" stopColor="#083b80" />
                </linearGradient>
                <linearGradient id="mcBase" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#f4f7f9" />
                    <stop offset="0.5" stopColor="#ccd5dc" />
                    <stop offset="1" stopColor="#8d99a4" />
                </linearGradient>
            </defs>

            {/* pedestal */}
            <path d="M19.5 33h9l1.8 5.5h-12.6z" fill="#b4bfc8" stroke="#71808c" strokeWidth="0.9" strokeLinejoin="round" />
            <rect x="12" y="38" width="24" height="4.6" rx="2.1" fill="url(#mcBase)" stroke="#6d7b87" strokeWidth="0.9" />

            {/* monitor shell */}
            <rect x="3.5" y="5.5" width="41" height="29" rx="3.6" fill="url(#mcCase)" stroke="#66727e" strokeWidth="1" />
            <rect x="5" y="7" width="38" height="26" rx="2.6" fill="none" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="0.9" />

            {/* screen */}
            <rect x="7.2" y="9" width="33.6" height="19.5" rx="1.4" fill="url(#mcScreen)" stroke="#2f4356" strokeWidth="1" />
            {/* glossy diagonal streaks */}
            <path d="M9.5 9.6h6.4L9.9 28h-2.2v-4.6z" fill="#ffffff" opacity="0.2" />
            <path d="M18.7 9.6h2.9L15.6 28h-2.9z" fill="#ffffff" opacity="0.14" />

            {/* bezel details */}
            <rect x="7.2" y="30" width="12" height="1.6" rx="0.8" fill="#a9b4bd" />
            <circle cx="39.4" cy="30.9" r="1.25" fill="#6ee36e" stroke="#2e7d32" strokeWidth="0.6" />
        </svg>
    );
}

/* ------------------------------------------------------------------ *
 * User account — the blue shirted bust from the XP welcome screen
 * ------------------------------------------------------------------ */
export function XpUser({ size = 48, className, style }: XpIconProps) {
    return (
        <svg {...svgProps(size, className, style)}>
            <defs>
                <linearGradient id="usSkin" x1="0.2" y1="0" x2="0.8" y2="1">
                    <stop offset="0" stopColor="#ffe6c8" />
                    <stop offset="0.55" stopColor="#f2c193" />
                    <stop offset="1" stopColor="#d29a67" />
                </linearGradient>
                <linearGradient id="usShirt" x1="0.15" y1="0" x2="0.75" y2="1">
                    <stop offset="0" stopColor="#8dc0f0" />
                    <stop offset="0.35" stopColor="#3d86d6" />
                    <stop offset="0.75" stopColor="#1b56a8" />
                    <stop offset="1" stopColor="#123f80" />
                </linearGradient>
                <linearGradient id="usHair" x1="0.2" y1="0" x2="0.8" y2="1">
                    <stop offset="0" stopColor="#8a5c33" />
                    <stop offset="1" stopColor="#4a2d14" />
                </linearGradient>
            </defs>

            {/* shoulders */}
            <path
                d="M6.5 43.5c0-8.6 6.4-13.6 17.5-13.6s17.5 5 17.5 13.6z"
                fill="url(#usShirt)"
                stroke="#123b74"
                strokeWidth="1"
                strokeLinejoin="round"
            />
            {/* collar */}
            <path d="M19.6 31.2 24 36.6l4.4-5.4-2.2-1.1H21.8z" fill="#ffffff" opacity="0.9" />
            <path d="M12 34.5c1.7-1.6 3.9-2.8 6.5-3.5" fill="none" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.4" strokeLinecap="round" />

            {/* neck */}
            <path d="M20.4 24h7.2v6.4l-3.6 2.4-3.6-2.4z" fill="#e0a877" stroke="#c08b57" strokeWidth="0.8" strokeLinejoin="round" />

            {/* head */}
            <ellipse cx="24" cy="17" rx="8.1" ry="8.9" fill="url(#usSkin)" stroke="#b8804f" strokeWidth="1" />
            {/* hair */}
            <path
                d="M15.9 15.6c0-5.4 3.5-8.6 8.1-8.6s8.1 3.2 8.1 8.6c-1.2-1.1-1.5-3-1.9-4.3-2.3 1.8-9.4 2.1-12.1.3-.5 1.2-1.1 2.7-2.2 4z"
                fill="url(#usHair)"
                stroke="#3d2410"
                strokeWidth="0.8"
                strokeLinejoin="round"
            />
            {/* face highlight */}
            <ellipse cx="20.9" cy="15.6" rx="2.4" ry="3.2" fill="#ffffff" opacity="0.22" />
        </svg>
    );
}

/* ------------------------------------------------------------------ *
 * Folder — the amber XP shell folder with a document inside
 * ------------------------------------------------------------------ */
export function XpFolder({ size = 48, className, style }: XpIconProps) {
    return (
        <svg {...svgProps(size, className, style)}>
            <defs>
                <linearGradient id="fdBack" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#ffe9a6" />
                    <stop offset="0.5" stopColor="#fdcb5f" />
                    <stop offset="1" stopColor="#e9a52c" />
                </linearGradient>
                <linearGradient id="fdFront" x1="0.1" y1="0" x2="0.4" y2="1">
                    <stop offset="0" stopColor="#fff3c4" />
                    <stop offset="0.35" stopColor="#ffd469" />
                    <stop offset="0.8" stopColor="#f5ad33" />
                    <stop offset="1" stopColor="#dc8f14" />
                </linearGradient>
            </defs>

            {/* back panel + tab */}
            <path
                d="M3.5 12.6a2 2 0 0 1 2-2h11.4l3.4 3.4h21.2a2 2 0 0 1 2 2v20.6a2 2 0 0 1-2 2H5.5a2 2 0 0 1-2-2z"
                fill="url(#fdBack)"
                stroke="#a9711a"
                strokeWidth="1"
                strokeLinejoin="round"
            />
            {/* paper */}
            <rect x="10" y="13.8" width="28" height="17.6" rx="0.8" fill="#ffffff" stroke="#b4b8bc" strokeWidth="0.8" />
            <g fill="#9aa1a8">
                <rect x="12.6" y="16.4" width="22.8" height="1.3" rx="0.65" />
                <rect x="12.6" y="19.4" width="22.8" height="1.3" rx="0.65" />
                <rect x="12.6" y="22.4" width="16" height="1.3" rx="0.65" />
            </g>

            {/* front flap, drawn in perspective */}
            <path
                d="M6.9 20.4h37.4a1.6 1.6 0 0 1 1.55 2l-3.9 15.6a2.4 2.4 0 0 1-2.33 1.8H5.6a1.6 1.6 0 0 1-1.55-2l3.42-16.2z"
                fill="url(#fdFront)"
                stroke="#b87c17"
                strokeWidth="1"
                strokeLinejoin="round"
            />
            {/* gloss along the flap fold */}
            <path d="M8.4 22.2h35.4l-0.5 2H7.98z" fill="#ffffff" opacity="0.5" />
        </svg>
    );
}

/* ------------------------------------------------------------------ *
 * Gears — used across XP for system / settings surfaces
 * ------------------------------------------------------------------ */
function Gear({
    cx,
    cy,
    r,
    teeth,
    toothW,
    toothH,
    fill,
    stroke,
    hub,
}: {
    cx: number;
    cy: number;
    r: number;
    teeth: number;
    toothW: number;
    toothH: number;
    fill: string;
    stroke: string;
    hub: string;
}) {
    return (
        <g>
            {Array.from({ length: teeth }).map((_, i) => (
                <rect
                    key={i}
                    x={cx - toothW / 2}
                    y={cy - r - toothH * 0.62}
                    width={toothW}
                    height={toothH}
                    rx={toothW * 0.28}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth="0.8"
                    strokeLinejoin="round"
                    transform={`rotate(${(360 / teeth) * i} ${cx} ${cy})`}
                />
            ))}
            <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth="1" />
            <circle cx={cx} cy={cy} r={r * 0.42} fill={hub} stroke={stroke} strokeWidth="0.9" />
            <path
                d={`M${cx - r * 0.8} ${cy - r * 0.25}a${r * 0.85} ${r * 0.85} 0 0 1 ${r * 0.6} -${r * 0.62}`}
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.65"
                strokeWidth="1.3"
                strokeLinecap="round"
            />
        </g>
    );
}

export function XpGears({ size = 48, className, style }: XpIconProps) {
    return (
        <svg {...svgProps(size, className, style)}>
            <defs>
                <linearGradient id="gearSteel" x1="0.1" y1="0" x2="0.7" y2="1">
                    <stop offset="0" stopColor="#fbfdff" />
                    <stop offset="0.35" stopColor="#d6dfe8" />
                    <stop offset="0.7" stopColor="#9dacba" />
                    <stop offset="1" stopColor="#6f8090" />
                </linearGradient>
                <linearGradient id="gearBlue" x1="0.1" y1="0" x2="0.7" y2="1">
                    <stop offset="0" stopColor="#9fd0f5" />
                    <stop offset="0.45" stopColor="#3f8ed8" />
                    <stop offset="1" stopColor="#17549e" />
                </linearGradient>
            </defs>

            <Gear cx={31} cy={32} r={7.6} teeth={7} toothW={4} toothH={5} fill="url(#gearBlue)" stroke="#12467f" hub="#e9f3fb" />
            <Gear cx={19} cy={19} r={10.4} teeth={8} toothW={4.8} toothH={6} fill="url(#gearSteel)" stroke="#5d6d7c" hub="#8fbde8" />
        </svg>
    );
}

/* ------------------------------------------------------------------ *
 * Briefcase — the XP "My Briefcase" leather case
 * ------------------------------------------------------------------ */
export function XpBriefcase({ size = 48, className, style }: XpIconProps) {
    return (
        <svg {...svgProps(size, className, style)}>
            <defs>
                <linearGradient id="bcBody" x1="0.1" y1="0" x2="0.4" y2="1">
                    <stop offset="0" stopColor="#f0d193" />
                    <stop offset="0.28" stopColor="#d9a94f" />
                    <stop offset="0.62" stopColor="#b8802c" />
                    <stop offset="1" stopColor="#8d5c1a" />
                </linearGradient>
                <linearGradient id="bcBand" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#ffeec4" />
                    <stop offset="0.5" stopColor="#e2b969" />
                    <stop offset="1" stopColor="#b8842f" />
                </linearGradient>
                <linearGradient id="bcMetal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#fdfefe" />
                    <stop offset="0.5" stopColor="#c9d3da" />
                    <stop offset="1" stopColor="#7f8d99" />
                </linearGradient>
            </defs>

            {/* handle */}
            <path
                d="M18 15.5v-3.2a2.6 2.6 0 0 1 2.6-2.6h6.8a2.6 2.6 0 0 1 2.6 2.6v3.2"
                fill="none"
                stroke="#7a4f16"
                strokeWidth="3"
                strokeLinecap="round"
            />
            <path
                d="M18 15.5v-3.2a2.6 2.6 0 0 1 2.6-2.6h6.8a2.6 2.6 0 0 1 2.6 2.6v3.2"
                fill="none"
                stroke="#dcae5c"
                strokeWidth="1.2"
                strokeLinecap="round"
            />

            {/* case */}
            <rect x="3.6" y="14.6" width="40.8" height="25.4" rx="3" fill="url(#bcBody)" stroke="#6d4210" strokeWidth="1" />
            <rect x="5.2" y="16.2" width="37.6" height="22.2" rx="2" fill="none" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="0.9" />

            {/* lid seam band */}
            <rect x="3.6" y="24" width="40.8" height="4.6" fill="url(#bcBand)" stroke="#6d4210" strokeWidth="0.9" />

            {/* latches */}
            <rect x="12.4" y="22.6" width="5.4" height="7.4" rx="1.1" fill="url(#bcMetal)" stroke="#5f6d78" strokeWidth="0.9" />
            <rect x="30.2" y="22.6" width="5.4" height="7.4" rx="1.1" fill="url(#bcMetal)" stroke="#5f6d78" strokeWidth="0.9" />
            {/* lock */}
            <rect x="21.4" y="22.2" width="5.2" height="8.2" rx="1.2" fill="url(#bcMetal)" stroke="#5f6d78" strokeWidth="0.9" />
            <circle cx="24" cy="26.3" r="1.15" fill="#6a7783" />
        </svg>
    );
}

/* ------------------------------------------------------------------ *
 * Open book — XP help / documentation style
 * ------------------------------------------------------------------ */
export function XpBook({ size = 48, className, style }: XpIconProps) {
    return (
        <svg {...svgProps(size, className, style)}>
            <defs>
                <linearGradient id="bkCover" x1="0" y1="0" x2="0.3" y2="1">
                    <stop offset="0" stopColor="#7ab4ea" />
                    <stop offset="0.4" stopColor="#2f74c8" />
                    <stop offset="1" stopColor="#12437f" />
                </linearGradient>
                <linearGradient id="bkPageL" x1="0" y1="0" x2="1" y2="0.4">
                    <stop offset="0" stopColor="#dfe5ea" />
                    <stop offset="0.45" stopColor="#ffffff" />
                    <stop offset="1" stopColor="#f2f5f8" />
                </linearGradient>
                <linearGradient id="bkPageR" x1="1" y1="0" x2="0" y2="0.4">
                    <stop offset="0" stopColor="#dfe5ea" />
                    <stop offset="0.45" stopColor="#ffffff" />
                    <stop offset="1" stopColor="#f2f5f8" />
                </linearGradient>
            </defs>

            {/* cover */}
            <path
                d="M24 13.6c-5-3.4-11.4-4.2-18.2-3.1a1.9 1.9 0 0 0-1.6 1.9v22.4a1.6 1.6 0 0 0 1.9 1.6c6.2-1 12.1-.3 16.7 2.6a2.2 2.2 0 0 0 2.4 0c4.6-2.9 10.5-3.6 16.7-2.6a1.6 1.6 0 0 0 1.9-1.6V12.4a1.9 1.9 0 0 0-1.6-1.9c-6.8-1.1-13.2-.3-18.2 3.1z"
                fill="url(#bkCover)"
                stroke="#0e3567"
                strokeWidth="1"
                strokeLinejoin="round"
            />

            {/* pages */}
            <path
                d="M22.6 16.2c-4.4-2.7-9.9-3.4-15.6-2.6v18.8c5.7-.7 11.2 0 15.6 2.6z"
                fill="url(#bkPageL)"
                stroke="#a9b4bd"
                strokeWidth="0.9"
                strokeLinejoin="round"
            />
            <path
                d="M25.4 16.2c4.4-2.7 9.9-3.4 15.6-2.6v18.8c-5.7-.7-11.2 0-15.6 2.6z"
                fill="url(#bkPageR)"
                stroke="#a9b4bd"
                strokeWidth="0.9"
                strokeLinejoin="round"
            />

            {/* text lines */}
            <g fill="#9aa5af">
                <rect x="10" y="19.4" width="10.2" height="1.15" rx="0.57" />
                <rect x="10" y="22.4" width="10.2" height="1.15" rx="0.57" />
                <rect x="10" y="25.4" width="7.4" height="1.15" rx="0.57" />
                <rect x="27.8" y="19.4" width="10.2" height="1.15" rx="0.57" />
                <rect x="27.8" y="22.4" width="10.2" height="1.15" rx="0.57" />
                <rect x="27.8" y="25.4" width="7.4" height="1.15" rx="0.57" />
            </g>

            {/* spine + bookmark */}
            <path d="M22.6 16.2h2.8v18.8h-2.8z" fill="#0f3d74" opacity="0.35" />
            <path d="M31.6 11.9v11.4l2.5-2.3 2.5 2.3V11.1z" fill="#d33a35" stroke="#8d1f1c" strokeWidth="0.8" strokeLinejoin="round" />
        </svg>
    );
}

/* ------------------------------------------------------------------ *
 * Certificate — the Windows .cer page with rosette and ribbons
 * ------------------------------------------------------------------ */
export function XpCertificate({ size = 48, className, style }: XpIconProps) {
    return (
        <svg {...svgProps(size, className, style)}>
            <defs>
                <linearGradient id="ctPage" x1="0.1" y1="0" x2="0.6" y2="1">
                    <stop offset="0" stopColor="#ffffff" />
                    <stop offset="0.6" stopColor="#f4f6f8" />
                    <stop offset="1" stopColor="#dde3e8" />
                </linearGradient>
                <linearGradient id="ctSeal" x1="0.2" y1="0" x2="0.8" y2="1">
                    <stop offset="0" stopColor="#ffe9a0" />
                    <stop offset="0.45" stopColor="#f2b830" />
                    <stop offset="1" stopColor="#b57a0c" />
                </linearGradient>
                <linearGradient id="ctRibbon" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#e2564f" />
                    <stop offset="0.5" stopColor="#c22a24" />
                    <stop offset="1" stopColor="#8e1713" />
                </linearGradient>
            </defs>

            {/* page */}
            <rect x="8.4" y="4.6" width="31.2" height="38.8" rx="1.4" fill="url(#ctPage)" stroke="#8e99a3" strokeWidth="1" />
            <rect x="10.6" y="6.8" width="26.8" height="34.4" rx="0.8" fill="none" stroke="#c2a34e" strokeWidth="0.9" />

            {/* header + body text */}
            <g fill="#7d8891">
                <rect x="14.2" y="10.6" width="19.6" height="2.2" rx="1.1" fill="#5f6b75" />
                <rect x="13.4" y="16.4" width="21.2" height="1.3" rx="0.65" />
                <rect x="13.4" y="19.6" width="21.2" height="1.3" rx="0.65" />
                <rect x="13.4" y="22.8" width="21.2" height="1.3" rx="0.65" />
                <rect x="13.4" y="26" width="13.4" height="1.3" rx="0.65" />
            </g>
            {/* signature */}
            <path d="M13.6 33.4c1.6-1.9 2.7-1.2 3.4 0 .6 1 1.4 1.2 2.2-.3.7-1.3 1.6-1 2.3.3" fill="none" stroke="#5b6570" strokeWidth="0.9" strokeLinecap="round" />
            <rect x="13.4" y="36.2" width="11.6" height="0.9" rx="0.45" fill="#aab4bd" />

            {/* ribbons */}
            <path d="M28.6 36.4l-2.2 7.2 4.1-1.9 2.7 1.6z" fill="url(#ctRibbon)" stroke="#7c120f" strokeWidth="0.8" strokeLinejoin="round" />
            <path d="M35.8 36.4l3.4 6.6-4.2-.9-2.4 2z" fill="url(#ctRibbon)" stroke="#7c120f" strokeWidth="0.8" strokeLinejoin="round" />

            {/* rosette */}
            {Array.from({ length: 10 }).map((_, i) => (
                <ellipse
                    key={i}
                    cx="32.2"
                    cy="27.6"
                    rx="2.4"
                    ry="7.4"
                    fill="url(#ctSeal)"
                    stroke="#9b6807"
                    strokeWidth="0.6"
                    transform={`rotate(${i * 18} 32.2 27.6)`}
                    opacity="0.95"
                />
            ))}
            <circle cx="32.2" cy="27.6" r="4.6" fill="url(#ctSeal)" stroke="#9b6807" strokeWidth="0.9" />
            <path d="M29.6 26.2a3.6 3.6 0 0 1 2.6-2" fill="none" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M30.4 27.9l1.4 1.5 2.6-3.2" fill="none" stroke="#8a5c05" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

/* ------------------------------------------------------------------ *
 * Mail — Outlook Express style envelope
 * ------------------------------------------------------------------ */
export function XpMail({ size = 48, className, style }: XpIconProps) {
    return (
        <svg {...svgProps(size, className, style)}>
            <defs>
                <linearGradient id="mlBody" x1="0.1" y1="0" x2="0.5" y2="1">
                    <stop offset="0" stopColor="#ffffff" />
                    <stop offset="0.5" stopColor="#f0f3f6" />
                    <stop offset="1" stopColor="#cfd8e0" />
                </linearGradient>
                <linearGradient id="mlFlap" x1="0.2" y1="0" x2="0.6" y2="1">
                    <stop offset="0" stopColor="#ffffff" />
                    <stop offset="0.55" stopColor="#e4eaf0" />
                    <stop offset="1" stopColor="#b9c5d0" />
                </linearGradient>
                <linearGradient id="mlLetter" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#ffffff" />
                    <stop offset="1" stopColor="#e8edf2" />
                </linearGradient>
            </defs>

            {/* letter peeking out */}
            <rect x="10.6" y="7.4" width="26.8" height="16" rx="1" fill="url(#mlLetter)" stroke="#98a3ae" strokeWidth="0.9" />
            <g fill="#a4b4c4">
                <rect x="13.4" y="10.4" width="21.2" height="1.3" rx="0.65" />
                <rect x="13.4" y="13.4" width="21.2" height="1.3" rx="0.65" />
                <rect x="13.4" y="16.4" width="14" height="1.3" rx="0.65" />
            </g>

            {/* envelope body */}
            <rect x="3.6" y="13.4" width="40.8" height="26.6" rx="2.4" fill="url(#mlBody)" stroke="#6f7c88" strokeWidth="1" />

            {/* back folds */}
            <path d="M4.4 38.6 19.4 25.6l4.6 3.6 4.6-3.6 15 13z" fill="#e6ecf2" stroke="#9aa6b1" strokeWidth="0.8" strokeLinejoin="round" />

            {/* front flap */}
            <path d="M4.2 15 24 30.4 43.8 15z" fill="url(#mlFlap)" stroke="#6f7c88" strokeWidth="1" strokeLinejoin="round" />
            <path d="M6.6 15.6 24 29.2 41.4 15.6z" fill="none" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="0.9" />
        </svg>
    );
}

/* ------------------------------------------------------------------ *
 * Printer
 * ------------------------------------------------------------------ */
export function XpPrinter({ size = 48, className, style }: XpIconProps) {
    return (
        <svg {...svgProps(size, className, style)}>
            <defs>
                <linearGradient id="prBody" x1="0.1" y1="0" x2="0.4" y2="1">
                    <stop offset="0" stopColor="#fdfefe" />
                    <stop offset="0.35" stopColor="#dbe3ea" />
                    <stop offset="0.7" stopColor="#aab7c3" />
                    <stop offset="1" stopColor="#7d8b98" />
                </linearGradient>
                <linearGradient id="prSlot" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#5a6773" />
                    <stop offset="1" stopColor="#39434c" />
                </linearGradient>
            </defs>

            {/* sheet feeding in */}
            <rect x="13" y="5.4" width="22" height="14" rx="0.8" fill="#ffffff" stroke="#a8b2bb" strokeWidth="0.9" />
            <g fill="#a9b4bf">
                <rect x="15.6" y="8.2" width="16.8" height="1.2" rx="0.6" />
                <rect x="15.6" y="11" width="16.8" height="1.2" rx="0.6" />
                <rect x="15.6" y="13.8" width="11" height="1.2" rx="0.6" />
            </g>

            {/* chassis */}
            <rect x="5" y="18.4" width="38" height="16.4" rx="2.6" fill="url(#prBody)" stroke="#69757f" strokeWidth="1" />
            <rect x="6.6" y="20" width="34.8" height="13.2" rx="1.8" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="0.9" />
            <rect x="12.4" y="21.2" width="23.2" height="2.6" rx="1.3" fill="url(#prSlot)" />
            <circle cx="39" cy="30.4" r="1.3" fill="#6ee36e" stroke="#2e7d32" strokeWidth="0.6" />
            <rect x="8.4" y="28.6" width="7" height="1.6" rx="0.8" fill="#93a0ac" />

            {/* printed sheet */}
            <path d="M12.4 30.6h23.2v9.4a1 1 0 0 1-1 1H13.4a1 1 0 0 1-1-1z" fill="#ffffff" stroke="#a8b2bb" strokeWidth="0.9" strokeLinejoin="round" />
            <g fill="#b6c0c9">
                <rect x="15.2" y="33.6" width="17.6" height="1.2" rx="0.6" />
                <rect x="15.2" y="36.4" width="11.6" height="1.2" rx="0.6" />
            </g>
        </svg>
    );
}

/* ------------------------------------------------------------------ *
 * Run — a shell window with an execute arrow
 * ------------------------------------------------------------------ */
export function XpRun({ size = 48, className, style }: XpIconProps) {
    return (
        <svg {...svgProps(size, className, style)}>
            <defs>
                <linearGradient id="rnTitle" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#5b9ee8" />
                    <stop offset="0.5" stopColor="#2a6fc9" />
                    <stop offset="1" stopColor="#12488f" />
                </linearGradient>
                <linearGradient id="rnArrow" x1="0.2" y1="0" x2="0.8" y2="1">
                    <stop offset="0" stopColor="#a6e77f" />
                    <stop offset="0.45" stopColor="#54b62e" />
                    <stop offset="1" stopColor="#2b7c12" />
                </linearGradient>
            </defs>

            {/* window */}
            <rect x="4.6" y="9" width="38.8" height="27" rx="2.2" fill="#f3f6f9" stroke="#5f6d79" strokeWidth="1" />
            <path d="M4.6 11.2a2.2 2.2 0 0 1 2.2-2.2h34.4a2.2 2.2 0 0 1 2.2 2.2v5.4H4.6z" fill="url(#rnTitle)" stroke="#12488f" strokeWidth="0.9" />
            <path d="M6.4 10.4h35.2v2H6.4z" fill="#ffffff" opacity="0.3" />
            <g fill="#8e9aa5">
                <rect x="8" y="20" width="24" height="1.4" rx="0.7" />
                <rect x="8" y="23.6" width="18" height="1.4" rx="0.7" />
            </g>

            {/* execute arrow */}
            <path
                d="M20.6 24.4h9.2v-5.2l11 9.4-11 9.4v-5.2h-9.2z"
                fill="url(#rnArrow)"
                stroke="#236b0e"
                strokeWidth="1"
                strokeLinejoin="round"
            />
            <path d="M22.4 26.2h8.8" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
    );
}

/* ------------------------------------------------------------------ *
 * The Windows XP flag — used on the Start button
 * ------------------------------------------------------------------ */
export function XpFlag({ size = 48, className, style }: XpIconProps) {
    return (
        <svg {...svgProps(size, className, style)}>
            <defs>
                <linearGradient id="flRed" x1="0" y1="0" x2="0.5" y2="1">
                    <stop offset="0" stopColor="#ff8b52" />
                    <stop offset="0.45" stopColor="#f65314" />
                    <stop offset="1" stopColor="#c53506" />
                </linearGradient>
                <linearGradient id="flGreen" x1="0" y1="0" x2="0.5" y2="1">
                    <stop offset="0" stopColor="#bde35c" />
                    <stop offset="0.45" stopColor="#7cbb00" />
                    <stop offset="1" stopColor="#548200" />
                </linearGradient>
                <linearGradient id="flBlue" x1="0" y1="0" x2="0.5" y2="1">
                    <stop offset="0" stopColor="#7fd4ff" />
                    <stop offset="0.45" stopColor="#00a1f1" />
                    <stop offset="1" stopColor="#0071ab" />
                </linearGradient>
                <linearGradient id="flYellow" x1="0" y1="0" x2="0.5" y2="1">
                    <stop offset="0" stopColor="#ffe07a" />
                    <stop offset="0.45" stopColor="#ffbb00" />
                    <stop offset="1" stopColor="#c98600" />
                </linearGradient>
            </defs>

            {/* the flag flies up to the right, panes bowing with the wave */}
            <g stroke="#ffffff" strokeOpacity="0.85" strokeWidth="0.9" strokeLinejoin="round">
                <path d="M5.6 15.2c4.4-3.8 10.2-6 16.6-6.8v12.4c-6.4.8-12.2 3-16.6 6.8z" fill="url(#flRed)" />
                <path d="M25 8.2c6.2-.6 12.4-.2 18 1.5v12.4c-5.6-1.7-11.8-2.1-18-1.5z" fill="url(#flGreen)" />
                <path d="M5.6 29.4c4.4-3.8 10.2-6 16.6-6.8V35c-6.4.8-12.2 3-16.6 6.8z" fill="url(#flBlue)" />
                <path d="M25 22.4c6.2-.6 12.4-.2 18 1.5v12.4c-5.6-1.7-11.8-2.1-18-1.5z" fill="url(#flYellow)" />
            </g>

            {/* sheen across the top half */}
            <path
                d="M5.6 15.2c4.4-3.8 10.2-6 16.6-6.8 6.2-.6 12.4-.2 18 1.5l3-.1c-6.4-2.6-13.6-3.4-21-2.6-6.4.8-12.2 3-16.6 6.8z"
                fill="#ffffff"
                opacity="0.3"
            />
        </svg>
    );
}

/* ------------------------------------------------------------------ *
 * Start orb — the glossy blue pearl with the four pane flag.
 * The flag is an upright 2x2 grid of waving panes put through a shear
 * so it leans the way the real logo does: right column drops, bottom
 * row slides left.
 * ------------------------------------------------------------------ */
const ORB_PANES = [
    { x: 0, y: 0, fill: 'url(#orbRed)', hi: '#ffd6c4' },
    { x: 12.7, y: 0, fill: 'url(#orbGreen)', hi: '#e2f5c2' },
    { x: 0, y: 11.1, fill: 'url(#orbBlue)', hi: '#c9ecfd' },
    { x: 12.7, y: 11.1, fill: 'url(#orbYellow)', hi: '#fff0c0' },
];

/** One waving pane: top and bottom edges share the same S curve, so the
 *  band keeps a constant thickness. */
const PANE = 'M0 0.55C3.9-0.9 7.3 1.5 11.2 0.25V9.85C7.3 11.1 3.9 8.7 0 10.15Z';
const PANE_HI = 'M0.85 1.4C4.1 0.25 7.2 2.25 10.35 1.2V4.5C7.2 5.5 4.1 3.5 0.85 4.65Z';

export function StartOrb({ size = 48, className, style }: XpIconProps) {
    return (
        <svg {...svgProps(size, className, style)}>
            <defs>
                <linearGradient id="orbFace" x1="0.35" y1="0" x2="0.6" y2="1">
                    <stop offset="0" stopColor="#4a6d90" />
                    <stop offset="0.22" stopColor="#2b5480" />
                    <stop offset="0.5" stopColor="#1b4e85" />
                    <stop offset="0.72" stopColor="#1c78b8" />
                    <stop offset="0.9" stopColor="#33a8e4" />
                    <stop offset="1" stopColor="#8ddcfb" />
                </linearGradient>
                <linearGradient id="orbRim" x1="0.3" y1="0" x2="0.6" y2="1">
                    <stop offset="0" stopColor="#16324e" />
                    <stop offset="0.55" stopColor="#12395f" />
                    <stop offset="1" stopColor="#5cb4e4" />
                </linearGradient>
                <radialGradient id="orbGlow" cx="0.5" cy="0.5" r="0.5">
                    <stop offset="0" stopColor="#bfeaff" stopOpacity="0.75" />
                    <stop offset="1" stopColor="#bfeaff" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="orbRed" x1="0" y1="0" x2="0.4" y2="1">
                    <stop offset="0" stopColor="#ff8a5c" />
                    <stop offset="0.35" stopColor="#f0522a" />
                    <stop offset="1" stopColor="#c92a09" />
                </linearGradient>
                <linearGradient id="orbGreen" x1="0" y1="0" x2="0.4" y2="1">
                    <stop offset="0" stopColor="#b6e274" />
                    <stop offset="0.35" stopColor="#7cc03f" />
                    <stop offset="1" stopColor="#4a8c17" />
                </linearGradient>
                <linearGradient id="orbBlue" x1="0" y1="0" x2="0.4" y2="1">
                    <stop offset="0" stopColor="#8ad6f7" />
                    <stop offset="0.35" stopColor="#31a4e1" />
                    <stop offset="1" stopColor="#0a6cb4" />
                </linearGradient>
                <linearGradient id="orbYellow" x1="0" y1="0" x2="0.4" y2="1">
                    <stop offset="0" stopColor="#ffe085" />
                    <stop offset="0.35" stopColor="#ffc123" />
                    <stop offset="1" stopColor="#dd8800" />
                </linearGradient>
            </defs>

            {/* pearl */}
            <circle cx="24" cy="24" r="23.4" fill="url(#orbRim)" />
            <circle cx="24" cy="24" r="22.1" fill="url(#orbFace)" />
            <ellipse cx="24" cy="40.5" rx="14.5" ry="7" fill="url(#orbGlow)" />
            <ellipse cx="24" cy="9.4" rx="14" ry="5.2" fill="#ffffff" opacity="0.13" />
            <circle cx="24" cy="24" r="21.7" fill="none" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="0.8" />

            {/* flag */}
            <g transform="translate(11 12.6) scale(0.887) translate(5.38 0) matrix(1 0.2 -0.26 1 0 0)">
                {/* the pane edges read as thickness against the pearl */}
                {ORB_PANES.map((p, i) => (
                    <path key={`s${i}`} d={PANE} transform={`translate(${p.x + 0.5} ${p.y + 0.7})`} fill="#0a2542" opacity="0.42" />
                ))}
                {ORB_PANES.map((p, i) => (
                    <g key={i} transform={`translate(${p.x} ${p.y})`}>
                        <path d={PANE} fill={p.fill} stroke={p.fill} strokeWidth="1.2" strokeLinejoin="round" />
                        <path d={PANE_HI} fill={p.hi} opacity="0.5" />
                    </g>
                ))}
            </g>
        </svg>
    );
}

/* ------------------------------------------------------------------ *
 * Internet Explorer style globe — used for the intro / welcome app
 * ------------------------------------------------------------------ */
export function XpGlobe({ size = 48, className, style }: XpIconProps) {
    return (
        <svg {...svgProps(size, className, style)}>
            <defs>
                <radialGradient id="gbSea" cx="0.35" cy="0.28" r="0.85">
                    <stop offset="0" stopColor="#bfe6ff" />
                    <stop offset="0.35" stopColor="#4aa5e8" />
                    <stop offset="0.75" stopColor="#1663b4" />
                    <stop offset="1" stopColor="#0b3a76" />
                </radialGradient>
                <linearGradient id="gbRing" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#ffe9a8" />
                    <stop offset="0.5" stopColor="#e8a417" />
                    <stop offset="1" stopColor="#a86c05" />
                </linearGradient>
            </defs>

            {/* back half of the orbiting ring, occluded by the globe */}
            <ellipse
                cx="24"
                cy="27.4"
                rx="20"
                ry="6.6"
                fill="none"
                stroke="url(#gbRing)"
                strokeWidth="3.4"
                transform="rotate(-20 24 27.4)"
            />

            <circle cx="24" cy="24" r="17.4" fill="url(#gbSea)" stroke="#0a3468" strokeWidth="1" />
            {/* land masses */}
            <path
                d="M11.6 17.4c2.4-1.6 5-1.1 7.2.2 1.9 1.1 3.6.4 5.4-.4 2.2-1 4.2-.4 5 1.3.7 1.5-.6 2.7-2.4 3.1-2.2.5-3.3 1.6-3 3.2.3 1.7-1 2.6-3 2.4-2.4-.2-3.7.8-4 2.8-.3 2.1-2 2.9-3.9 2.1-2.4-1-3.9-3.2-4.4-6-.4-2.4.2-5.2 3.1-8.7z"
                fill="#63bb5c"
                stroke="#2c7a30"
                strokeWidth="0.7"
                strokeLinejoin="round"
            />
            <path
                d="M30.6 28.4c2-1.4 4.4-1.6 6.6-.6-.6 3.4-2.6 6.4-5.6 8.2-1.8-.6-2.6-2-2.2-3.8.2-1.2.6-2.6 1.2-3.8z"
                fill="#63bb5c"
                stroke="#2c7a30"
                strokeWidth="0.7"
                strokeLinejoin="round"
            />
            {/* meridians */}
            <ellipse cx="24" cy="24" rx="8.4" ry="17.4" fill="none" stroke="#0e4a8c" strokeOpacity="0.45" strokeWidth="0.9" />
            <path d="M7.2 19.2h33.6M7.2 29h33.6" stroke="#0e4a8c" strokeOpacity="0.45" strokeWidth="0.9" fill="none" />
            {/* highlight */}
            <ellipse cx="17.6" cy="14.6" rx="7.4" ry="4.8" fill="#ffffff" opacity="0.28" transform="rotate(-28 17.6 14.6)" />

            {/* front half of the orbiting ring, drawn over the globe */}
            <path
                d="M4 27.4A20 6.6 0 0 0 44 27.4"
                fill="none"
                stroke="url(#gbRing)"
                strokeWidth="3.4"
                transform="rotate(-20 24 27.4)"
                strokeLinecap="round"
            />
            <path
                d="M4 27.4A20 6.6 0 0 0 44 27.4"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.45"
                strokeWidth="1"
                transform="rotate(-20 24 27.4)"
                strokeLinecap="round"
            />
        </svg>
    );
}
