import React from "react";

// Renders the "Invoy XXXXXXX" lockbox pill that appears on listing card images.
// Uses the exact asset pieces from the Figma design.
interface LockboxPillProps {
  label: string;
}

export default function LockboxPill({ label }: LockboxPillProps) {
  return (
    <div className="bg-white flex gap-2 items-center px-3 py-1 rounded-[8px] shrink-0 drop-shadow-[0px_6px_8px_rgba(0,0,0,0.08),0px_3px_3px_rgba(0,0,0,0.12),0px_9px_14px_rgba(0,0,0,0.05)]">
      {/* Lockbox icon – composite from design assets */}
      <div className="relative shrink-0" style={{ width: 10, height: 17 }}>
        {/* Body left */}
        <img
          alt=""
          src="/assets/0fccd.svg"
          style={{ position: "absolute", width: "7.534px", height: "10.688px", left: 0, top: "5.81px" }}
        />
        {/* Shackle */}
        <img
          alt=""
          src="/assets/588c8.svg"
          style={{ position: "absolute", width: "7.264px", height: "7.305px", left: "0.13px", top: 0 }}
        />
        {/* Keyhole */}
        <img
          alt=""
          src="/assets/8723c.svg"
          style={{ position: "absolute", width: "2.885px", height: "3.014px", left: "2.44px", top: "8.02px" }}
        />
        {/* Body right */}
        <img
          alt=""
          src="/assets/596fc.svg"
          style={{ position: "absolute", width: "7.534px", height: "10.747px", left: 0, top: "5.75px" }}
        />
      </div>
      <p className="font-['SF_Pro_Text:Medium'] text-[14px] leading-[20px] text-[#2b2b2b] text-center whitespace-nowrap">
        {label}
      </p>
    </div>
  );
}
