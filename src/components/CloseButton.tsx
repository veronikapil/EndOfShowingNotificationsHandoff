/**
 * CloseButton — design-system circle close button.
 *
 * Matches Figma node *FloatButton* (33:841 / 33:906):
 *   - 32 × 32 px white circle, 1 px border var(--colors/neutral/border/colorborder)
 *   - 16 × 16 px close icon centred inside
 *
 * Usage:
 *   <CloseButton onClick={onClose} />
 */
import React from "react";

interface CloseButtonProps {
  onClick: () => void;
  className?: string;
}

export default function CloseButton({ onClick, className = "" }: CloseButtonProps) {
  return (
    <button
      type="button"
      aria-label="Close"
      onClick={onClick}
      className={`bg-white border border-[var(--colors\/neutral\/border\/colorborder,#cdcdcd)] flex items-center justify-center rounded-[999px] shrink-0 size-[32px] ${className}`}
    >
      {/* Button Close — 24 × 24 clip area with 16 × 16 icon centred */}
      <div className="overflow-clip relative rounded-[4px] shrink-0 size-[24px]">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[16px]">
          <img
            alt=""
            className="absolute block inset-0 max-w-none size-full"
            src="/assets/28ad0.svg"
          />
        </div>
      </div>
    </button>
  );
}
