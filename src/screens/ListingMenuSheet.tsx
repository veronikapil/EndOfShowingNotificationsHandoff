import React from "react";
import { listings } from "../lib/data";
import CloseButton from "../components/CloseButton";

interface ListingMenuSheetProps {
  listingId: string;
  onClose: () => void;
  onListingSettings: () => void;
}

// Chevron right icon from Figma (33:729)
function Chevron() {
  return (
    <div className="flex items-center justify-center size-[14px] shrink-0">
      <img alt="" className="block max-w-none size-full" src="/assets/93079.svg" />
    </div>
  );
}

// "No activity yet" tag shown for disabled items on missing-access listings
function NoActivityTag() {
  return (
    <span className="font-['SF_Pro_Text:Regular'] text-sm leading-[18px] text-[var(--color-black)] bg-[#f5f5f5] border border-[#d9d9d9] rounded-[4px] px-[6px] py-[2px] whitespace-nowrap">
      No activity yet
    </span>
  );
}

export default function ListingMenuSheet({ listingId, onClose, onListingSettings }: ListingMenuSheetProps) {
  const listing = listings.find((l) => l.id === listingId);
  const hasAccess = listing?.hasAccess ?? false;

  // Items that require access data are disabled when the listing has no access set up
  const menuItems: { label: string; action: (() => void) | null; disabled?: boolean }[] = [
    { label: "Listing Settings",     action: onListingSettings, disabled: false },
    { label: "Listing Activity",     action: null,              disabled: !hasAccess },
    { label: "Activity Seller Report", action: null,            disabled: !hasAccess },
    { label: "Link Listing",         action: null,              disabled: false },
  ];

  return (
    <div className="fixed inset-0 z-50 flex flex-col">
      {/* Dark overlay */}
      <div
        className="flex-1 bg-[rgba(2,2,2,0.45)]"
        onClick={onClose}
      />
      {/* Sheet */}
      <div className="bg-white w-full rounded-tl-[16px] rounded-tr-[16px] flex flex-col overflow-hidden">
        {/* Title row */}
        <div className="flex flex-col items-start justify-center pb-4 pt-6 px-6 w-full">
          <div className="flex gap-3 items-center justify-center w-full">
            <div className="flex items-baseline flex-1">
              <p className="font-['SF_Pro_Text:Semibold'] text-[20px] leading-[28px] text-black whitespace-nowrap">
                {listing?.address.replace(".", "") ?? "123 Toronto st"}
              </p>
            </div>
            <CloseButton onClick={onClose} />
          </div>
        </div>

        {/* Menu items */}
        {menuItems.map((item, i) => (
          <React.Fragment key={item.label}>
            <div className="flex flex-col gap-6 items-start justify-center pt-6 px-6 w-full">
              <div className="flex items-center justify-between w-full">
                <button
                  onClick={() => {
                    if (item.disabled) return;
                    if (item.action) item.action();
                    else onClose();
                  }}
                  disabled={item.disabled}
                  className={`font-['SF_Pro_Text:Regular'] text-[16px] leading-[22px] whitespace-nowrap text-left flex-1 ${
                    item.disabled ? "text-[var(--color-text-disabled)] cursor-default" : "text-black"
                  }`}
                >
                  {item.label}
                </button>
                {/* Right-side element: "No activity yet" tag for disabled, chevron for active */}
                {item.disabled ? <NoActivityTag /> : <Chevron />}
              </div>
              {i < menuItems.length - 1 && (
                <div className="bg-[#f0f0f0] h-px opacity-60 w-full" />
              )}
            </div>
          </React.Fragment>
        ))}
        <div className="h-8" />
      </div>
    </div>
  );
}
