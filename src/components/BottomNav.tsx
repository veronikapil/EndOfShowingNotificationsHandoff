import React from "react";

export type BottomTabId = "home" | "showings" | "lockboxes" | "messages";

interface BottomNavProps {
  active: BottomTabId;
  onSelect: (tab: BottomTabId) => void;
}

const blue = "#2c6ef2";
const dark = "#2b2b2b";

export default function BottomNav({ active, onSelect }: BottomNavProps) {
  return (
    <div className="bg-white flex gap-4 items-start justify-center pt-3 px-px w-full shadow-[0px_-1px_0px_0px_rgba(0,0,0,0.08)] shrink-0" style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}>
      {/* Home */}
      <button onClick={() => onSelect("home")} className="flex flex-col gap-[5px] items-center w-[56px] shrink-0">
        <svg width="23" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z"
            fill={active === "home" ? blue : "none"}
            stroke={active === "home" ? blue : dark}
            strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 21V12h6v9"
            stroke={active === "home" ? blue : dark}
            strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span className={`text-[12px] leading-[1.4] whitespace-nowrap ${active === "home" ? "font-['SF_Pro_Text:Semibold'] text-[#2c6ef2]" : "font-['SF_Pro_Text:Regular'] text-[#2b2b2b]"}`}>
          Home
        </span>
      </button>

      {/* Showings */}
      <button onClick={() => onSelect("showings")} className="flex flex-col gap-[5px] items-center w-[72px] shrink-0">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="4" width="18" height="18" rx="2"
            stroke={active === "showings" ? blue : dark} strokeWidth="1.8"/>
          <path d="M16 2v4M8 2v4M3 10h18"
            stroke={active === "showings" ? blue : dark} strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
        <span className={`text-[12px] leading-[1.4] whitespace-nowrap ${active === "showings" ? "font-['SF_Pro_Text:Semibold'] text-[#2c6ef2]" : "font-['SF_Pro_Text:Regular'] text-[#2b2b2b]"}`}>
          Showings
        </span>
      </button>

      {/* My lockboxes */}
      <button onClick={() => onSelect("lockboxes")} className="flex flex-col gap-[5px] items-center w-[95px] shrink-0">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="10" width="18" height="12" rx="2"
            stroke={active === "lockboxes" ? blue : dark} strokeWidth="1.8"/>
          <path d="M7 10V7a5 5 0 0 1 10 0v3"
            stroke={active === "lockboxes" ? blue : dark} strokeWidth="1.8" strokeLinecap="round"/>
          <circle cx="12" cy="16" r="1.5" fill={active === "lockboxes" ? blue : dark}/>
        </svg>
        <span className={`text-[12px] leading-[1.4] whitespace-nowrap text-center ${active === "lockboxes" ? "font-['SF_Pro_Text:Semibold'] text-[#2c6ef2]" : "font-['SF_Pro_Text:Regular'] text-[#2b2b2b]"}`}>
          My lockboxes
        </span>
      </button>

      {/* Messages */}
      <button onClick={() => onSelect("messages")} className="flex flex-col gap-[8px] items-center w-[72px] shrink-0">
        <div className="h-[20px] overflow-clip relative shrink-0 w-[20.909px]">
          <div className="absolute inset-[3.84%_1.09%_1.16%_3.26%]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/18fb2.svg" />
          </div>
        </div>
        <span className={`text-[12px] leading-[1.4] whitespace-nowrap ${active === "messages" ? "font-['SF_Pro_Text:Semibold'] text-[#2c6ef2]" : "font-['SF_Pro_Text:Regular'] text-[#2b2b2b]"}`}>
          Messages
        </span>
      </button>
    </div>
  );
}
