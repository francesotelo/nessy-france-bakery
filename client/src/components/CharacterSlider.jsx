import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const CHARACTERS = [
  {
    name: "Hello Kitty",
    bg: "#F39C8F",
    badge: "🎀",
  },
  {
    name: "My Melody",
    bg: "#F6A6C1",
    badge: "🐰",
  },
  {
    name: "Cinnamoroll",
    bg: "#9ECAE9",
    badge: "☁️",
  },
  {
    name: "Kuromi",
    bg: "#C4A7D7",
    badge: "🖤",
  },
  {
    name: "Keroppi",
    bg: "#A4C986",
    badge: "🐸",
  },
  {
    name: "Pompompurin",
    bg: "#FDE68A",
    badge: "🍮",
  },
  {
    name: "Chococat",
    bg: "#F2A97E",
    badge: "🐱",
  },
  {
    name: "Pochacco",
    bg: "#F19A8E",
    badge: "🐶",
  },
  {
    name: "Little Twin Stars",
    bg: "#F5A8C7",
    badge: "⭐",
  },
  {
    name: "Badtz-Maru",
    bg: "#C5C8CE",
    badge: "🐧",
  },
];

function CharacterAvatar({ name }) {
  switch (name) {
    case "Hello Kitty":
      return (
        <svg viewBox="0 0 100 100" className="w-20 h-20">
          <path d="M24 34 L20 14 L38 24 Z" fill="#FFF" stroke="#3B2314" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M76 34 L80 14 L62 24 Z" fill="#FFF" stroke="#3B2314" strokeWidth="2.5" strokeLinejoin="round" />
          <ellipse cx="50" cy="48" rx="30" ry="23" fill="#FFF" stroke="#3B2314" strokeWidth="2.5" />
          <circle cx="37" cy="49" r="3" fill="#3B2314" />
          <circle cx="63" cy="49" r="3" fill="#3B2314" />
          <ellipse cx="50" cy="54" rx="4" ry="2.8" fill="#FACC15" stroke="#3B2314" strokeWidth="1.8" />
          <line x1="14" y1="45" x2="24" y2="47" stroke="#3B2314" strokeWidth="2" strokeLinecap="round" />
          <line x1="13" y1="52" x2="23" y2="52" stroke="#3B2314" strokeWidth="2" strokeLinecap="round" />
          <line x1="86" y1="45" x2="76" y2="47" stroke="#3B2314" strokeWidth="2" strokeLinecap="round" />
          <line x1="87" y1="52" x2="77" y2="52" stroke="#3B2314" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="66" cy="24" rx="7" ry="6" fill="#EF4444" stroke="#3B2314" strokeWidth="2" />
          <ellipse cx="78" cy="29" rx="7" ry="6" fill="#EF4444" stroke="#3B2314" strokeWidth="2" />
          <circle cx="72" cy="26" r="4" fill="#EF4444" stroke="#3B2314" strokeWidth="2" />
          <rect x="34" y="70" width="32" height="18" rx="6" fill="#EF4444" stroke="#3B2314" strokeWidth="2.2" />
          <circle cx="41" cy="76" r="2.2" fill="#FACC15" />
          <circle cx="59" cy="76" r="2.2" fill="#FACC15" />
        </svg>
      );
    case "My Melody":
      return (
        <svg viewBox="0 0 100 100" className="w-20 h-20">
          <ellipse cx="26" cy="34" rx="16" ry="8" transform="rotate(-18 26 34)" fill="#F472B6" stroke="#3B2314" strokeWidth="2.5" />
          <ellipse cx="74" cy="34" rx="16" ry="8" transform="rotate(18 74 34)" fill="#F472B6" stroke="#3B2314" strokeWidth="2.5" />
          <path d="M24 54 C24 30 76 30 76 54 C76 70 64 74 50 74 C36 74 24 70 24 54 Z" fill="#F472B6" stroke="#3B2314" strokeWidth="2.5" />
          <ellipse cx="50" cy="56" rx="20" ry="15" fill="#FFF" stroke="#3B2314" strokeWidth="2" />
          <circle cx="41" cy="54" r="2.8" fill="#3B2314" />
          <circle cx="59" cy="54" r="2.8" fill="#3B2314" />
          <ellipse cx="50" cy="59" rx="3" ry="2.2" fill="#FACC15" stroke="#3B2314" strokeWidth="1.5" />
          <path d="M32 34 L42 29 L40 40 Z" fill="#FDE047" stroke="#3B2314" strokeWidth="2" />
          <path d="M48 34 L38 29 L40 40 Z" fill="#FDE047" stroke="#3B2314" strokeWidth="2" />
          <circle cx="40" cy="34" r="3" fill="#FDE047" stroke="#3B2314" strokeWidth="1.8" />
        </svg>
      );
    case "Cinnamoroll":
      return (
        <svg viewBox="0 0 100 100" className="w-20 h-20">
          <ellipse cx="20" cy="54" rx="15" ry="7" transform="rotate(-12 20 54)" fill="#FFF" stroke="#3B2314" strokeWidth="2.5" />
          <ellipse cx="80" cy="54" rx="15" ry="7" transform="rotate(12 80 54)" fill="#FFF" stroke="#3B2314" strokeWidth="2.5" />
          <ellipse cx="50" cy="48" rx="22" ry="17" fill="#FFF" stroke="#3B2314" strokeWidth="2.5" />
          <circle cx="40" cy="48" r="2.8" fill="#38BDF8" />
          <circle cx="60" cy="48" r="2.8" fill="#38BDF8" />
          <ellipse cx="35" cy="53" rx="4" ry="2.2" fill="#F9A8D4" />
          <ellipse cx="65" cy="53" rx="4" ry="2.2" fill="#F9A8D4" />
          <path d="M46 52 Q50 56 54 52" fill="none" stroke="#3B2314" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="50" cy="73" rx="13" ry="10" fill="#FFF" stroke="#3B2314" strokeWidth="2.5" />
        </svg>
      );
    case "Kuromi":
      return (
        <svg viewBox="0 0 100 100" className="w-20 h-20">
          <path d="M26 36 L22 14 L42 26 Z" fill="#3B2314" stroke="#3B2314" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M74 36 L78 14 L58 26 Z" fill="#3B2314" stroke="#3B2314" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="22" cy="14" r="3.5" fill="#F472B6" stroke="#3B2314" strokeWidth="1.8" />
          <circle cx="78" cy="14" r="3.5" fill="#F472B6" stroke="#3B2314" strokeWidth="1.8" />
          <ellipse cx="50" cy="48" rx="25" ry="21" fill="#3B2314" />
          <ellipse cx="50" cy="53" rx="19" ry="14" fill="#FFF" />
          <circle cx="50" cy="34" r="5" fill="#F472B6" />
          <circle cx="41" cy="52" r="2.8" fill="#3B2314" />
          <circle cx="59" cy="52" r="2.8" fill="#3B2314" />
          <ellipse cx="50" cy="56" rx="2.5" ry="1.8" fill="#F472B6" />
          <path d="M46 60 Q50 63 54 60" fill="none" stroke="#3B2314" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Keroppi":
      return (
        <svg viewBox="0 0 100 100" className="w-20 h-20">
          <circle cx="38" cy="30" r="11" fill="#FFF" stroke="#3B2314" strokeWidth="2.5" />
          <circle cx="62" cy="30" r="11" fill="#FFF" stroke="#3B2314" strokeWidth="2.5" />
          <circle cx="40" cy="30" r="4" fill="#3B2314" />
          <circle cx="60" cy="30" r="4" fill="#3B2314" />
          <ellipse cx="50" cy="52" rx="26" ry="19" fill="#84CC16" stroke="#3B2314" strokeWidth="2.5" />
          <ellipse cx="32" cy="54" rx="4.5" ry="3" fill="#F472B6" />
          <ellipse cx="68" cy="54" rx="4.5" ry="3" fill="#F472B6" />
          <path d="M40 56 L50 62 L60 56" fill="none" stroke="#3B2314" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="36" y="70" width="28" height="16" rx="5" fill="#4D7C0F" stroke="#3B2314" strokeWidth="2.2" />
        </svg>
      );
    case "Pompompurin":
      return (
        <svg viewBox="0 0 100 100" className="w-20 h-20">
          <ellipse cx="24" cy="48" rx="8" ry="16" transform="rotate(20 24 48)" fill="#FDE047" stroke="#3B2314" strokeWidth="2.5" />
          <ellipse cx="76" cy="48" rx="8" ry="16" transform="rotate(-20 76 48)" fill="#FDE047" stroke="#3B2314" strokeWidth="2.5" />
          <path d="M26 68 C26 32 74 32 74 68 C74 82 64 86 50 86 C36 86 26 82 26 68 Z" fill="#FDE047" stroke="#3B2314" strokeWidth="2.5" />
          <ellipse cx="50" cy="31" rx="14" ry="5" fill="#78350F" stroke="#3B2314" strokeWidth="2.2" />
          <circle cx="40" cy="51" r="2.8" fill="#3B2314" />
          <circle cx="60" cy="51" r="2.8" fill="#3B2314" />
          <path d="M45 55 Q48 58 50 54 Q52 58 55 55" fill="none" stroke="#3B2314" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "Chococat":
      return (
        <svg viewBox="0 0 100 100" className="w-20 h-20">
          <path d="M26 36 L24 16 L42 28 Z" fill="#292524" stroke="#3B2314" strokeWidth="2.2" />
          <path d="M74 36 L76 16 L58 28 Z" fill="#292524" stroke="#3B2314" strokeWidth="2.2" />
          <ellipse cx="50" cy="48" rx="25" ry="20" fill="#292524" />
          <circle cx="40" cy="47" r="5.5" fill="#FFF" />
          <circle cx="60" cy="47" r="5.5" fill="#FFF" />
          <circle cx="40" cy="47" r="3" fill="#3B2314" />
          <circle cx="60" cy="47" r="3" fill="#3B2314" />
          <ellipse cx="50" cy="53" rx="3.5" ry="2.2" fill="#A16207" />
          <rect x="38" y="68" width="24" height="5" rx="2.5" fill="#38BDF8" />
        </svg>
      );
    case "Pochacco":
      return (
        <svg viewBox="0 0 100 100" className="w-20 h-20">
          <ellipse cx="24" cy="36" rx="13" ry="6" transform="rotate(28 24 36)" fill="#292524" />
          <ellipse cx="76" cy="32" rx="6" ry="14" transform="rotate(15 76 32)" fill="#292524" />
          <ellipse cx="50" cy="50" rx="23" ry="20" fill="#FFF" stroke="#3B2314" strokeWidth="2.5" />
          <circle cx="41" cy="50" r="2.8" fill="#3B2314" />
          <circle cx="59" cy="50" r="2.8" fill="#3B2314" />
          <circle cx="50" cy="55" r="3" fill="#292524" />
          <rect x="36" y="70" width="28" height="16" rx="6" fill="#EF4444" stroke="#3B2314" strokeWidth="2.2" />
        </svg>
      );
    case "Little Twin Stars":
      return (
        <svg viewBox="0 0 100 100" className="w-20 h-20">
          <circle cx="35" cy="46" r="16" fill="#7DD3FC" stroke="#3B2314" strokeWidth="2.2" />
          <circle cx="35" cy="50" r="11" fill="#FFF1E6" />
          <circle cx="32" cy="50" r="2" fill="#3B2314" />
          <circle cx="39" cy="50" r="2" fill="#3B2314" />
          <circle cx="65" cy="46" r="16" fill="#F9A8D4" stroke="#3B2314" strokeWidth="2.2" />
          <circle cx="65" cy="50" r="11" fill="#FFF1E6" />
          <circle cx="61" cy="50" r="2" fill="#3B2314" />
          <circle cx="68" cy="50" r="2" fill="#3B2314" />
          <rect x="25" y="64" width="20" height="18" rx="6" fill="#FFF" stroke="#3B2314" strokeWidth="2" />
          <rect x="55" y="64" width="20" height="18" rx="6" fill="#FFF" stroke="#3B2314" strokeWidth="2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 100 100" className="w-20 h-20">
          <path d="M32 30 L38 18 L45 28 L50 16 L55 28 L62 18 L68 30 Z" fill="#292524" />
          <ellipse cx="50" cy="52" rx="23" ry="23" fill="#292524" />
          <ellipse cx="50" cy="60" rx="14" ry="13" fill="#FFF" />
          <path d="M35 44 L47 47 L47 52 L35 52 Z" fill="#FFF" />
          <path d="M65 44 L53 47 L53 52 L65 52 Z" fill="#FFF" />
          <circle cx="42" cy="49" r="2.5" fill="#3B2314" />
          <circle cx="58" cy="49" r="2.5" fill="#3B2314" />
          <path d="M43 56 L57 56 L50 62 Z" fill="#FACC15" stroke="#3B2314" strokeWidth="1.5" />
        </svg>
      );
  }
}

export default function CharacterSlider({
  selectedCharacter,
  setSelectedCharacter,
}) {
  const sliderRef = useRef(null);

  const scrollByAmount = (offset) => {
    if (!sliderRef.current) return;
    sliderRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  const handleSelect = (name) => {
    setSelectedCharacter((prev) => (prev === name ? "All" : name));
  };

  return (
    <section className="bg-white/80 border-b border-[#3B2314]/10 py-8 md:py-10">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-6">
          <h2 className="text-[11px] sm:text-xs font-extrabold tracking-[0.2em] uppercase text-[#3B2314]">
            WHO&apos;S YOUR FAVORITE?
          </h2>

          {selectedCharacter !== "All" && (
            <button
              onClick={() => setSelectedCharacter("All")}
              className="mt-2 text-[11px] font-bold text-[#3B2314] bg-[#FDE678] px-3 py-0.5 rounded-full border border-[#3B2314]/20 hover:bg-[#FCD94B] transition"
            >
              Showing {selectedCharacter} · Show All ×
            </button>
          )}
        </div>

        <div className="relative flex items-center">
          <button
            type="button"
            onClick={() => scrollByAmount(-320)}
            aria-label="Scroll characters left"
            className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-white border border-[#3B2314]/15 shadow-sm text-[#3B2314] hover:bg-[#FDE678] transition shrink-0 mr-2"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            ref={sliderRef}
            className="flex items-center gap-5 sm:gap-7 overflow-x-auto scroll-smooth py-2 px-2 no-scrollbar w-full"
          >
            {CHARACTERS.map((char) => {
              const isSelected = selectedCharacter === char.name;
              return (
                <button
                  key={char.name}
                  type="button"
                  onClick={() => handleSelect(char.name)}
                  className="group flex flex-col items-center shrink-0 focus:outline-none"
                >
                  <div
                    className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center relative transition-all duration-300 ${
                      isSelected
                        ? "ring-4 ring-[#3B2314] ring-offset-2 ring-offset-white scale-105 shadow-md"
                        : "hover:scale-105 shadow-sm"
                    }`}
                    style={{
                      backgroundColor: char.bg,
                      backgroundImage:
                        "radial-gradient(rgba(255,255,255,0.55) 1.5px, transparent 1.5px)",
                      backgroundSize: "10px 10px",
                    }}
                  >
                    <CharacterAvatar name={char.name} />
                  </div>

                  <span
                    className={`mt-2.5 text-xs font-bold transition-colors ${
                      isSelected
                        ? "text-[#3B2314] underline decoration-2 underline-offset-4"
                        : "text-[#3B2314]/80 group-hover:text-[#3B2314]"
                    }`}
                  >
                    {char.name}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollByAmount(320)}
            aria-label="Scroll characters right"
            className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-white border border-[#3B2314]/15 shadow-sm text-[#3B2314] hover:bg-[#FDE678] transition shrink-0 ml-2"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}