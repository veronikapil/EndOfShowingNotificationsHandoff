import React from "react";

interface ToggleProps {
  checked: boolean;
  onChange?: (val: boolean) => void;
  className?: string;
}

export default function Toggle({ checked, onChange, className = "" }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange?.(!checked)}
      className={`relative flex items-center p-[2px] rounded-[32px] w-[52px] h-[31px] transition-colors duration-200 shrink-0 border-2 ${
        checked
          ? "bg-[#2c6ef2] border-[#2c6ef2]"
          : "bg-[#BFBFBF] border-[#BFBFBF]"
      } ${className}`}
    >
      <span
        className={`bg-white rounded-full w-[23px] h-[23px] shadow-[0px_0px_2px_0px_rgba(0,0,0,0.2)] transition-transform duration-200 block ${
          checked ? "translate-x-[21px]" : "translate-x-0"
        }`}
      />
    </button>
  );
}
