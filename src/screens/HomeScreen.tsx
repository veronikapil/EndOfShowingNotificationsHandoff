import React from "react";
import { listings, showings } from "../lib/data";
import LockboxPill from "../components/LockboxPill";
import BottomNav, { BottomTabId } from "../components/BottomNav";

interface HomeScreenProps {
  bottomTab: BottomTabId;
  onBottomTab: (t: BottomTabId) => void;
  onAddAccess: (listingId: string) => void;
  onListingMenu: (listingId: string) => void;
}

export default function HomeScreen({ bottomTab, onBottomTab, onAddAccess, onListingMenu }: HomeScreenProps) {
  return (
    <div className="bg-white flex flex-col w-full h-full overflow-hidden">
      {/* ── STICKY HEADER ─────────────────────────── */}
      <div className="flex flex-col shrink-0 sticky top-0 z-10">
        {/* Blue search bar */}
        <div className="bg-[#3d6bed] flex gap-3 h-[73px] items-center overflow-clip px-[17px] w-full">
          <div className="bg-white border border-[#d8defa] flex flex-1 gap-2 h-[40px] items-center min-w-0 overflow-clip px-3 rounded-[7px]">
            <div className="shrink-0 size-[13px] relative">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/a711a.svg" />
            </div>
            <p className="font-['SF_Pro_Text:Regular'] text-[#555] text-[13px] whitespace-nowrap">Search listings...</p>
          </div>
          <div className="flex h-[26px] items-end shrink-0 w-[23px] relative">
            <div className="h-[22px] shrink-0 w-[23px] relative">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/11fa0.svg" />
            </div>
            <div className="absolute h-[18px] left-[5px] top-0 w-[14px]">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/f6430.svg" />
            </div>
          </div>
        </div>

        {/* Dashboard heading + actions */}
        <div className="bg-white flex flex-col gap-[19px] h-[95px] items-start overflow-clip pl-[10px] pr-[18px] pt-3">
          <div className="flex h-[26px] items-center justify-between w-full">
            <p className="font-['SF_Pro_Text:Semibold'] text-[20px] leading-[28px] text-black whitespace-nowrap">Dashboard</p>
            <div className="flex gap-[23px] items-center">
              <div className="shrink-0 size-[21px] relative">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/6b075.svg" />
              </div>
              <div className="h-[24px] shrink-0 w-[19px] relative">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/3a89e.svg" />
              </div>
              <div className="bg-[#c4c4c4] flex items-center justify-center rounded-[100px] shrink-0 size-[24px]">
                <p className="font-['SF_Pro_Text:Regular'] text-[12px] text-white">VP</p>
              </div>
            </div>
          </div>
          {/* You / Brokerage scope */}
          <div className="flex gap-[10px] items-start pl-[5px]">
            <div className="bg-[#292929] flex h-[28px] items-center px-[13px] rounded-[100px]">
              <p className="font-['SF_Pro_Text:Semibold'] text-[14px] text-white whitespace-nowrap">You</p>
            </div>
            <div className="bg-[#f4f4f4] flex h-[28px] items-center px-[13px] rounded-[100px]">
              <p className="font-['SF_Pro_Text:Semibold'] text-[14px] text-[#303030] whitespace-nowrap">Brokerage</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── SCROLLABLE BODY ───────────────────────── */}
      <div className="flex-1 overflow-y-auto overscroll-contain">
        {/* Listings section */}
        <div className="flex flex-col gap-[10px] items-start pt-4">
          {/* Section heading */}
          <div className="flex items-center justify-between px-4 w-full">
            <p className="font-['SF_Pro_Text:Semibold'] text-[13px] text-[#303030]">Listings</p>
            <p className="font-['SF_Pro_Text:Semibold'] text-[10px] text-[#777977]">View All</p>
          </div>

          {/* Horizontal listing carousel */}
          <div className="flex gap-2 items-start pb-4 px-4 overflow-x-auto w-full" style={{ scrollSnapType: "x mandatory" }}>
            {listings.map((l) => (
              <div
                key={l.id}
                className="bg-white border border-[#e6e8e5] flex flex-col gap-2 items-center overflow-clip pb-4 rounded-[8px] shadow-[0px_8px_24px_0px_rgba(20,31,26,0.1)] shrink-0 w-[358px]"
                style={{ scrollSnapAlign: "start" }}
              >
                {/* Card image */}
                <div
                  className="relative overflow-hidden w-full"
                  style={{ height: l.hasAccess ? 201 : 151 }}
                >
                  <img
                    alt={l.address}
                    className="absolute inset-0 object-cover size-full pointer-events-none"
                    src={l.image}
                  />
                  {/* Top row overlays */}
                  <div className="absolute inset-0 flex items-start justify-between p-[10px] h-0">
                    {l.hasAccess && l.lockboxLabel ? (
                      <LockboxPill label={l.lockboxLabel} />
                    ) : (
                      /* Missing access badge */
                      <div className="bg-[#fff5f2] flex gap-[5px] h-[22px] items-center px-[12px] py-px rounded-[6px] shadow-[0px_6px_16px_0px_rgba(0,0,0,0.08),0px_3px_6px_-4px_rgba(0,0,0,0.12),0px_9px_28px_8px_rgba(0,0,0,0.05)]">
                        <div className="relative shrink-0 size-[12px]">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/0d5f8.svg" />
                        </div>
                        <p className="font-['SF_Pro_Text:Medium'] leading-[20px] text-[#d33030] text-[14px] whitespace-nowrap">
                          Missing access instructions
                        </p>
                      </div>
                    )}
                    {/* Status pill */}
                    <div className="bg-white flex items-center px-2 py-1 rounded-[100px] drop-shadow-[0px_6px_8px_rgba(0,0,0,0.08),0px_3px_3px_rgba(0,0,0,0.12),0px_9px_14px_rgba(0,0,0,0.05)]">
                      <p className="font-['SF_Pro_Text:Regular'] text-[14px] leading-[20px] text-[#2e880c] whitespace-nowrap">
                        {l.status}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card details */}
                {l.hasAccess ? (
                  <div className="flex items-end justify-between px-4 w-full">
                    <div className="flex flex-col gap-1 items-start w-[210px]">
                      <p className="font-['SF_Pro_Text:Semibold'] text-[16px] leading-[22px] text-[#333]">{l.address}</p>
                      <p className="font-['SF_Pro_Text:Regular'] text-[14px] leading-[1.4] text-[#2b2b2b]">{l.price}</p>
                      <p className="font-['SF_Pro_Text:Regular'] text-[14px] leading-[1.4] text-[#2b2b2b]">{l.mls}</p>
                    </div>
                    {/* 3-dot more button */}
                    <button
                      onClick={() => onListingMenu(l.id)}
                      className="border border-[#c5c6d0] flex flex-col items-center justify-center px-4 rounded-[4px] shadow-[0px_2px_0px_0px_rgba(0,0,0,0.02)] size-[29px]"
                    >
                      <svg width="4" height="16" viewBox="0 0 4 16" fill="#2b2b2b">
                        <circle cx="2" cy="2" r="1.5"/><circle cx="2" cy="8" r="1.5"/><circle cx="2" cy="14" r="1.5"/>
                      </svg>
                    </button>
                  </div>
                ) : (
                  <>
                    {/* Missing access — details centered */}
                    <div className="flex flex-col gap-1 items-start w-[318px]">
                      <p className="font-['SF_Pro_Text:Semibold'] text-[16px] leading-[22px] text-[#333]">{l.address}</p>
                      <p className="font-['SF_Pro_Text:Regular'] text-[14px] leading-[1.4] text-[#2b2b2b]">{l.price}</p>
                      <p className="font-['SF_Pro_Text:Regular'] text-[14px] leading-[1.4] text-[#2b2b2b]">{l.mls}</p>
                    </div>
                    {/* Actions row */}
                    <div className="relative h-[37px] w-[318px] overflow-clip">
                      <button
                        onClick={() => onAddAccess(l.id)}
                        className="absolute left-0 top-[4px] h-[33px] bg-[#2c6ef2] border border-[#1677ff] rounded-[6px] flex items-center justify-center cursor-pointer w-fit pl-[24px] pr-[24px] py-0"
                      >
                        <span className="font-['SF_Pro_Text:Semibold'] text-[14px] leading-[20px] text-white">Add Access</span>
                      </button>
                      <button
                        onClick={() => onListingMenu(l.id)}
                        className="absolute top-[6px] right-[-289px] bottom-[-6px] left-[274px] border border-[#c5c6d0] flex flex-col items-center justify-center px-4 rounded-[4px] shadow-[0px_2px_0px_0px_rgba(0,0,0,0.02)] w-fit h-[29px]"
                      >
                        <svg width="4" height="16" viewBox="0 0 4 16" fill="#2b2b2b">
                          <circle cx="2" cy="2" r="1.5"/><circle cx="2" cy="8" r="1.5"/><circle cx="2" cy="14" r="1.5"/>
                        </svg>
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ── Buyer Showings ───────────────────────── */}
        <div className="flex flex-col w-full">
          <div className="flex flex-col pt-[26px] px-[13px] w-full">
            <div className="flex items-center justify-between w-full">
              <p className="font-['SF_Pro_Text:Semibold'] text-[13px] text-[#303030] whitespace-nowrap">Buyer Showings</p>
              <p className="font-['SF_Pro_Text:Semibold'] text-[10px] text-[#777977] whitespace-nowrap">View All</p>
            </div>
            {/* Month header */}
            <div className="border-b border-[#e9e9e9] flex flex-col items-start pl-[10px] pt-2 w-full">
              <p className="font-['SF_Pro_Text:Semibold'] text-[12px] text-[#303030] whitespace-nowrap">June</p>
            </div>
            {/* Showing rows */}
            {showings.map((s) => (
              <div key={s.id} className="flex gap-[15px] h-[103px] items-center w-full relative">
                {/* Date column */}
                <div className="flex flex-col items-center text-[#777977] w-[39px] whitespace-nowrap shrink-0">
                  <p className="font-['SF_Pro_Text:Medium'] text-[9px]">{s.day}</p>
                  <p className="font-['SF_Pro_Text:Semibold'] text-[15px] leading-[1.2]">{s.date}</p>
                </div>
                {/* Details */}
                <div className="border-b border-[#e9e9e9] flex flex-1 flex-col gap-[3px] h-full items-start justify-center min-w-0 relative">
                  <div className="flex gap-[5px] items-center">
                    <div className="shrink-0 size-[14px] relative">
                      <img
                        alt=""
                        className="absolute block inset-0 max-w-none size-full"
                        src={s.status === "awaiting" ? "/assets/a5c92.svg" : "/assets/018db.svg"}
                      />
                    </div>
                    <p className="font-['SF_Pro_Text:Regular'] text-[13px] text-[#777977] whitespace-nowrap">{s.statusLabel}</p>
                  </div>
                  <p className="font-['SF_Pro_Text:Regular'] text-[13px] text-[#777977] truncate max-w-[200px]">{s.address}</p>
                  <p className="font-['SF_Pro_Text:Regular'] text-[13px] text-[#777977]">{s.time}</p>
                </div>
                {/* Thumbnail */}
                <div className="absolute right-0 rounded-[3px] size-[34px] overflow-hidden shrink-0 top-1/2 -translate-y-1/2">
                  <img src="/assets/685af.png" alt="" className="w-full h-full object-cover" />
                </div>
              </div>
            ))}
            {/* Fade-out gradient */}
            <div
              className="pointer-events-none h-[27px] w-full"
              style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.93) 60%, #fff 100%)" }}
            />
          </div>
          <div className="bg-[#e9e9e9] h-[9px] w-full" />
        </div>

        {/* ── Open Lockbox FAB ─────────────────────── */}
        <div className="flex justify-end px-4 py-4">
          <button className="bg-[#2b2b2b] flex gap-2 h-[56px] items-center px-4 py-2 rounded-[100px] shadow-[0px_3px_6px_0px_rgba(0,0,0,0.2)]">
            <div className="flex h-[29.748px] items-center justify-center w-[30.717px] shrink-0">
              <div style={{ transform: "rotate(-15deg)" }}>
                <div className="h-[24px] w-[25.37px] relative">
                  <div className="absolute inset-[0_0_0_0.64%]">
                    <img alt="" className="block max-w-none size-full" src="/assets/eeab6.svg" />
                  </div>
                </div>
              </div>
            </div>
            <p className="font-['SF_Pro_Text:Medium'] text-[16px] leading-[1.4] text-white whitespace-nowrap">Open Lockbox</p>
          </button>
        </div>

        {/* spacer so content isn't under the fixed bottom nav */}
        <div className="h-4" />
      </div>

      {/* ── FIXED BOTTOM NAV ──────────────────────── */}
      <BottomNav active={bottomTab} onSelect={onBottomTab} />
    </div>
  );
}
