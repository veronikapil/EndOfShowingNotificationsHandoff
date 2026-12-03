import React, { useState, useEffect } from "react";
import Toggle from "../components/Toggle";
import NotificationDetailSheet from "./NotificationDetailSheet";
import CloseButton from "../components/CloseButton";

interface AddAccessModalProps {
  onClose: () => void;
  onSave: () => void;
}

// Channel definitions (order matters for display)
const CHANNEL_ORDER = ["inapp", "push", "sms", "email"] as const;
const CHANNEL_LABELS: Record<string, string> = {
  inapp: "In-app",
  push: "Push",
  sms: "SMS",
  email: "Email",
};
const DEFAULT_CHANNELS: Record<string, boolean> = {
  inapp: true,
  push: true,
  sms: true,
  email: false,
};

export default function AddAccessModal({ onClose, onSave }: AddAccessModalProps) {
  const [instructions, setInstructions] = useState("");
  const [notifyStart, setNotifyStart] = useState(true);
  const [notifyEnd, setNotifyEnd] = useState(true);
  const [notifSheet, setNotifSheet] = useState<"start" | "end" | null>(null);
  const [startChannels, setStartChannels] = useState<Record<string, boolean>>({ ...DEFAULT_CHANNELS });
  const [endChannels, setEndChannels]     = useState<Record<string, boolean>>({ ...DEFAULT_CHANNELS });

  // Auto-toggle OFF when all channels are disabled
  useEffect(() => {
    if (Object.values(startChannels).every((v) => !v)) setNotifyStart(false);
  }, [startChannels]);
  useEffect(() => {
    if (Object.values(endChannels).every((v) => !v)) setNotifyEnd(false);
  }, [endChannels]);

  // When main toggle is turned ON while all channels are off → restore defaults
  const handleToggleStart = (val: boolean) => {
    if (val && Object.values(startChannels).every((v) => !v)) setStartChannels({ ...DEFAULT_CHANNELS });
    setNotifyStart(val);
  };
  const handleToggleEnd = (val: boolean) => {
    if (val && Object.values(endChannels).every((v) => !v)) setEndChannels({ ...DEFAULT_CHANNELS });
    setNotifyEnd(val);
  };

  return (
    <>
    <div className="fixed inset-0 z-50 flex flex-col pointer-events-auto">
      {/* Dark overlay */}
      <div className="flex-1 bg-black/45 h-full" onClick={onClose} />
      {/* Sheet */}
      <div className="bg-white w-full rounded-t-[16px] flex flex-col overflow-hidden" style={{ maxHeight: "92dvh" }}>
        {/* Scrollable content */}
        <div className="overflow-y-auto flex flex-col gap-4 p-6">
          {/* Close */}
          <div className="flex justify-end">
            <CloseButton onClick={onClose} />
          </div>

          {/* Title */}
          <p className="font-['SF_Pro_Text:Bold'] text-[24px] leading-[32px] text-black text-center w-full">
            {"Don't miss out on showings! Add access instructions."}
          </p>

          {/* Listing card */}
          <div className="bg-[#f5f5f5] flex items-center p-4 rounded-[16px] w-full">
            <div className="flex gap-4 items-center flex-1 min-w-0">
              <div className="relative rounded-[8px] shrink-0 size-[56px] overflow-hidden">
                <img
                  alt="123 Toronto st."
                  className="absolute inset-0 object-cover rounded-[8px] size-full pointer-events-none"
                  src="/assets/ae23a.png"
                />
              </div>
              <div className="flex flex-col items-start flex-1 min-w-0">
                <p className="font-['SF_Pro_Text:Semibold'] text-[16px] leading-[22px] text-[#333]">123 Toronto st.</p>
                <p className="font-['SF_Pro_Text:Regular'] text-[14px] leading-[1.4] text-[rgba(0,0,0,0.65)]">$1,000,000</p>
              </div>
            </div>
            {/* Settings gear */}
            <div className="overflow-clip relative shrink-0 size-[24px] ml-2">
              <div className="absolute inset-[8.49%_8.33%_8.17%_8.33%]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/35814.svg" />
              </div>
            </div>
          </div>

          {/* Access form */}
          <div className="flex flex-col gap-6 items-start w-full">
            {/* Select lockbox */}
            <div className="bg-white border border-[#8c8c8c] flex gap-2 items-center pl-3 pr-2 py-2 rounded-[6px] w-full">
              <span className="flex-1 font-['SF_Pro_Text:Regular'] text-[17px] leading-[28px] text-black">Select lockbox</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M6 9l6 6 6-6" stroke="#595D62" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>

            {/* Access instructions */}
            <div className="flex flex-col gap-2 w-full">
              <p className="font-['SF_Pro_Text:Medium'] text-[16px] leading-[24px] text-black">
                Access instructions{" "}
                <span className="font-['SF_Pro_Text:Regular'] text-[#595d62]">(optional)</span>
              </p>
              <div className="bg-white border border-[#757680] rounded-[8px] px-3 py-2 min-h-[82px]">
                <textarea
                  className="w-full font-['SF_Pro_Text:Regular'] text-[14px] leading-[24px] text-[#595d62] resize-none outline-none bg-transparent"
                  rows={3}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="flex flex-col w-full">
            <NotificationRowInline
              title="Notify me when showings start"
              checked={notifyStart}
              onToggle={handleToggleStart}
              onEdit={() => setNotifSheet("start")}
              channels={startChannels}
              divider
            />
            <NotificationRowInline
              title="Notify me when showings end"
              checked={notifyEnd}
              onToggle={handleToggleEnd}
              onEdit={() => setNotifSheet("end")}
              channels={endChannels}
              divider={false}
            />
          </div>
        </div>

        {/* Save button footer */}
        <div className="bg-white flex flex-col items-center justify-center h-[108px] py-4 w-full shadow-[0px_12px_6px_rgba(0,0,0,0.16),0px_0px_0.5px_rgba(0,0,0,0.4)] shrink-0">
          <button
            onClick={onSave}
            className="bg-[#2c6ef2] flex flex-col items-center justify-center px-4 rounded-[4px] h-[40px] w-[323px]"
          >
            <span className="font-['SF_Pro_Text:Semibold'] text-[16px] leading-[22px] text-white">Save</span>
          </button>
        </div>
      </div>
    </div>

    {notifSheet && (
      <NotificationDetailSheet
        type={notifSheet}
        onClose={() => setNotifSheet(null)}
        channels={notifSheet === "start" ? startChannels : endChannels}
        onChannelsChange={notifSheet === "start" ? setStartChannels : setEndChannels}
      />
    )}
    </>
  );
}

// ─── inline notification row ────────────────────────
interface NotificationRowInlineProps {
  title: string;
  checked: boolean;
  onToggle: (v: boolean) => void;
  onEdit: () => void;
  divider: boolean;
  channels: Record<string, boolean>;
}
function NotificationRowInline({ title, checked, onToggle, onEdit, divider, channels }: NotificationRowInlineProps) {
  const onList  = CHANNEL_ORDER.filter((id) => channels[id]).map((id) => CHANNEL_LABELS[id]);
  const offList = CHANNEL_ORDER.filter((id) => !channels[id]).map((id) => CHANNEL_LABELS[id]);
  const allOff  = onList.length === 0;
  const allOn   = offList.length === 0;

  // Format as "A, B, and C"
  const fmt = (arr: string[]) => {
    if (arr.length === 0) return "";
    if (arr.length === 1) return arr[0];
    if (arr.length === 2) return `${arr[0]} and ${arr[1]}`;
    return arr.slice(0, -1).join(", ") + ", and " + arr[arr.length - 1];
  };

  return (
    <div className={`flex items-start justify-between py-4 w-full ${divider ? "border-b border-[#f0f0f0]" : ""}`}>
      <div className="flex flex-col gap-2 flex-1 mr-3">
        <p className="font-['SF_Pro_Text:Semibold'] text-[16px] leading-[22px] text-[rgba(0,0,0,0.85)]">
          {title}
        </p>
        {checked && !allOff && (
          <div className="flex gap-2 items-start">
            <div className="flex flex-col flex-1 min-w-0">
              <div className="bg-[#f0f7ff] flex items-center gap-1 px-2 py-px rounded-[4px]">
                <span className="font-['SF_Pro_Text:Semibold'] text-[14px] leading-[20px] text-[#2b2b2b]">ON:</span>
                <span className="font-['SF_Pro_Text:Regular'] text-[14px] leading-[1.4] text-[#2b2b2b]"> {fmt(onList)}</span>
              </div>
              {!allOn && (
                <div className="flex items-center pl-2">
                  <p className="font-['SF_Pro_Text:Regular'] text-[14px] leading-[1.4] text-[#757680]">OFF: {fmt(offList)}</p>
                </div>
              )}
            </div>
            {/* EditFill icon from Figma (32:569) */}
            <button onClick={onEdit} className="shrink-0 mt-0.5 overflow-clip relative size-[17px]">
              <div className="absolute inset-[14.58%_12.5%_12.5%_12.5%]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/6dd09.svg" />
              </div>
            </button>
          </div>
        )}
      </div>
      <Toggle checked={checked && !allOff} onChange={onToggle} />
    </div>
  );
}
