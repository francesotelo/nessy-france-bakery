export function HeroLeftIllustration() {
  return (
    <svg viewBox="0 0 220 150" className="w-40 md:w-56 h-auto select-none">
      <ellipse cx="110" cy="134" rx="95" ry="12" fill="#F6C86E" opacity="0.6" />
      <rect x="34" y="92" width="18" height="36" rx="6" fill="#E89A65" stroke="#3B2314" strokeWidth="2.5" />
      <path d="M22 92 L64 92 L54 58 L32 58 Z" fill="#F47C7C" stroke="#3B2314" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="88" cy="118" r="14" fill="#7CC6FE" stroke="#3B2314" strokeWidth="2.5" />
      <path d="M78 112 Q88 106 98 114" fill="none" stroke="#3B2314" strokeWidth="2" />
      <path d="M77 121 Q89 116 100 122" fill="none" stroke="#3B2314" strokeWidth="2" />
      <rect x="112" y="88" width="76" height="42" rx="10" fill="#F9A8D4" stroke="#3B2314" strokeWidth="2.5" />
      <rect x="122" y="96" width="34" height="14" rx="4" fill="#FFF8EB" stroke="#3B2314" strokeWidth="2" />
      <circle cx="171" cy="103" r="6" fill="#FDE678" stroke="#3B2314" strokeWidth="2" />
      <line x1="122" y1="118" x2="178" y2="118" stroke="#3B2314" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="168" y1="88" x2="186" y2="66" stroke="#3B2314" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function HeroRightBear() {
  return (
    <svg viewBox="0 0 210 190" className="w-36 md:w-48 h-auto select-none">
      <circle cx="64" cy="48" r="22" fill="#D49A6A" stroke="#3B2314" strokeWidth="3" />
      <circle cx="64" cy="48" r="11" fill="#F3C69F" />
      <circle cx="146" cy="48" r="22" fill="#D49A6A" stroke="#3B2314" strokeWidth="3" />
      <circle cx="146" cy="48" r="11" fill="#F3C69F" />
      <ellipse cx="105" cy="144" rx="46" ry="40" fill="#D49A6A" stroke="#3B2314" strokeWidth="3" />
      <ellipse cx="105" cy="84" rx="52" ry="44" fill="#D49A6A" stroke="#3B2314" strokeWidth="3" />
      <ellipse cx="105" cy="95" rx="22" ry="16" fill="#FFF3DC" stroke="#3B2314" strokeWidth="2.5" />
      <ellipse cx="105" cy="89" rx="7" ry="5" fill="#3B2314" />
      <path d="M97 98 Q105 105 113 98" fill="none" stroke="#3B2314" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="83" cy="79" r="4.5" fill="#3B2314" />
      <circle cx="127" cy="79" r="4.5" fill="#3B2314" />
      <ellipse cx="73" cy="91" rx="7" ry="4" fill="#F47C7C" opacity="0.65" />
      <ellipse cx="137" cy="91" rx="7" ry="4" fill="#F47C7C" opacity="0.65" />
      <path d="M134 38 L152 28 L148 48 Z" fill="#F9A8D4" stroke="#3B2314" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M152 42 L168 34 L162 52 Z" fill="#F9A8D4" stroke="#3B2314" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="151" cy="42" r="4.5" fill="#F47C7C" stroke="#3B2314" strokeWidth="2" />
      <path
        d="M105 166 C105 166 76 148 76 130 C76 120 84 114 93 114 C99 114 103 118 105 122 C107 118 111 114 117 114 C126 114 134 120 134 130 C134 148 105 166 105 166 Z"
        fill="#7CC6FE"
        stroke="#3B2314"
        strokeWidth="2.5"
      />
      <ellipse cx="68" cy="138" rx="14" ry="18" transform="rotate(-20 68 138)" fill="#D49A6A" stroke="#3B2314" strokeWidth="3" />
      <ellipse cx="142" cy="138" rx="14" ry="18" transform="rotate(20 142 138)" fill="#D49A6A" stroke="#3B2314" strokeWidth="3" />
    </svg>
  );
}

export function ProductArtwork({ variant, bg }) {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center p-6 relative overflow-hidden transition-transform duration-500 group-hover:scale-105"
      style={{ backgroundColor: bg }}
    >
      <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/30" />
      <div className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full bg-white/25" />

      {variant === "tin" && (
        <svg viewBox="0 0 160 160" className="w-3/4 h-3/4 drop-shadow-sm">
          <rect x="24" y="34" width="112" height="96" rx="18" fill="#FFF8EB" stroke="#3B2314" strokeWidth="3" />
          <rect x="24" y="34" width="112" height="26" rx="12" fill="#F47C7C" stroke="#3B2314" strokeWidth="3" />
          <circle cx="80" cy="88" r="26" fill="#D49A6A" stroke="#3B2314" strokeWidth="2.5" />
          <circle cx="62" cy="68" r="9" fill="#D49A6A" stroke="#3B2314" strokeWidth="2.5" />
          <circle cx="98" cy="68" r="9" fill="#D49A6A" stroke="#3B2314" strokeWidth="2.5" />
          <circle cx="73" cy="85" r="2.5" fill="#3B2314" />
          <circle cx="87" cy="85" r="2.5" fill="#3B2314" />
          <ellipse cx="80" cy="93" rx="8" ry="6" fill="#FFF8EB" />
          <circle cx="80" cy="91" r="2.5" fill="#3B2314" />
        </svg>
      )}

      {variant === "mooncake" && (
        <svg viewBox="0 0 160 160" className="w-3/4 h-3/4 drop-shadow-sm">
          <rect x="22" y="38" width="116" height="86" rx="14" fill="#F9A8D4" stroke="#3B2314" strokeWidth="3" />
          <circle cx="58" cy="81" r="22" fill="#F6C86E" stroke="#3B2314" strokeWidth="2.5" />
          <circle cx="58" cy="81" r="14" fill="none" stroke="#3B2314" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx="104" cy="81" r="22" fill="#FDE678" stroke="#3B2314" strokeWidth="2.5" />
          <circle cx="104" cy="81" r="14" fill="none" stroke="#3B2314" strokeWidth="2" strokeDasharray="4 3" />
        </svg>
      )}

      {variant === "kit" && (
        <svg viewBox="0 0 160 160" className="w-3/4 h-3/4 drop-shadow-sm">
          <path d="M56 52 C56 28 104 28 104 52" fill="none" stroke="#3B2314" strokeWidth="4" strokeLinecap="round" />
          <rect x="32" y="52" width="96" height="82" rx="14" fill="#FDE678" stroke="#3B2314" strokeWidth="3" />
          <rect x="46" y="72" width="68" height="44" rx="8" fill="#FFF8EB" stroke="#3B2314" strokeWidth="2" />
          <circle cx="80" cy="94" r="12" fill="#F47C7C" />
        </svg>
      )}

      {variant === "palmier" && (
        <svg viewBox="0 0 160 160" className="w-3/4 h-3/4 drop-shadow-sm">
          <path
            d="M80 126 C52 126 30 98 36 68 C40 48 62 44 74 62 L80 74 L86 62 C98 44 120 48 124 68 C130 98 108 126 80 126 Z"
            fill="#E3A869"
            stroke="#3B2314"
            strokeWidth="3"
          />
          <path d="M56 76 C52 90 62 104 72 104" fill="none" stroke="#3B2314" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M104 76 C108 90 98 104 88 104" fill="none" stroke="#3B2314" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )}

      {variant === "stickers" && (
        <svg viewBox="0 0 160 160" className="w-3/4 h-3/4 drop-shadow-sm">
          <rect x="30" y="24" width="100" height="114" rx="16" fill="#FFF8EB" stroke="#3B2314" strokeWidth="3" />
          <path d="M44 54 C44 36 116 36 116 54 L116 122 L44 122 Z" fill="#A5D8FF" stroke="#3B2314" strokeWidth="2.5" />
          <rect x="58" y="68" width="44" height="54" rx="6" fill="#FDE678" stroke="#3B2314" strokeWidth="2" />
          <circle cx="80" cy="92" r="12" fill="#D49A6A" stroke="#3B2314" strokeWidth="2" />
        </svg>
      )}

      {variant === "cookies" && (
        <svg viewBox="0 0 160 160" className="w-3/4 h-3/4 drop-shadow-sm">
          <rect x="26" y="42" width="108" height="78" rx="14" fill="#FFF8EB" stroke="#3B2314" strokeWidth="3" />
          <circle cx="62" cy="80" r="20" fill="#D49A6A" stroke="#3B2314" strokeWidth="2.5" />
          <circle cx="56" cy="74" r="2.5" fill="#3B2314" />
          <circle cx="68" cy="84" r="2.5" fill="#3B2314" />
          <circle cx="100" cy="82" r="20" fill="#E3A869" stroke="#3B2314" strokeWidth="2.5" />
          <circle cx="95" cy="76" r="2.5" fill="#3B2314" />
          <circle cx="105" cy="86" r="2.5" fill="#3B2314" />
        </svg>
      )}

      {variant === "postcard" && (
        <svg viewBox="0 0 160 160" className="w-3/4 h-3/4 drop-shadow-sm">
          <rect x="26" y="34" width="108" height="92" rx="12" fill="#B2F2BB" stroke="#3B2314" strokeWidth="3" />
          <circle cx="80" cy="78" r="24" fill="#FDE678" stroke="#3B2314" strokeWidth="2.5" />
          <path d="M26 106 Q80 86 134 106 L134 114 Q134 126 122 126 L38 126 Q26 126 26 114 Z" fill="#74C0FC" />
        </svg>
      )}

      {variant === "tshirt" && (
        <svg viewBox="0 0 160 160" className="w-3/4 h-3/4 drop-shadow-sm">
          <path
            d="M52 34 L30 52 L44 70 L54 62 L54 128 L106 128 L106 62 L116 70 L130 52 L108 34 L92 42 Q80 50 68 42 Z"
            fill="#4A2C18"
            stroke="#3B2314"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="80" cy="82" r="15" fill="#FDE678" />
        </svg>
      )}
    </div>
  );
}