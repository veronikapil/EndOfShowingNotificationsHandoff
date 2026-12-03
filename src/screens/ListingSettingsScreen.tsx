import React, { useState, useEffect } from "react";
import Toggle from "../components/Toggle";
import NotificationDetailSheet from "./NotificationDetailSheet";

type TabId = "access" | "showings" | "contacts" | "restrictions";

interface ListingSettingsScreenProps {
  onBack: () => void;
  initialTab?: TabId;
}

const tabs: { id: TabId; label: string }[] = [
  { id: "access", label: "Access" },
  { id: "showings", label: "Showings" },
  { id: "contacts", label: "Contacts" },
  { id: "restrictions", label: "Restrictions" },
];

export default function ListingSettingsScreen({ onBack, initialTab = "access" }: ListingSettingsScreenProps) {
  const [activeTab, setActiveTab] = useState<TabId>(initialTab);

  return (
    <div className="bg-white flex flex-col w-full h-full overflow-hidden">
      {/* ── HEADER ──────────────────────────────── */}
      <div className="relative shrink-0" style={{ height: 155 }}>
        {/* Listing photo fills header */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            alt="5 Forest avenue"
            className="absolute h-[100.06%] left-0 max-w-none top-[-0.03%] w-full object-cover"
            src="/assets/8a5ee.png"
          />
        </div>

        {/* White nav bar */}
        <div className="absolute left-0 right-0 top-0 bg-white flex flex-col h-[65px] items-start justify-end">
          <button
            className="flex gap-2 h-[56px] items-center cursor-pointer"
            onClick={onBack}
          >
            <div className="flex h-[48px] items-center justify-center px-3 py-[10px] rounded-[8px] shrink-0">
              {/* Back arrow using the asset from design */}
              <div className="relative shrink-0 size-[36px]">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/b869a.svg" />
              </div>
            </div>
            <div className="flex flex-col items-start justify-center">
              <p className="font-['SF_Pro_Text:Bold'] text-[20px] leading-[20px] text-[#1a1b21]">
                5 Forest avenue
              </p>
            </div>
          </button>
        </div>

        {/* Tab bar */}
        <div className="absolute left-0 right-0 bottom-0 bg-white flex gap-6 items-center justify-center h-[50px] px-4 w-full cursor-pointer">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-center py-[14px] relative shrink-0 border-b-2 transition-colors ${
                activeTab === tab.id ? "border-[#2c6ef2]" : "border-transparent"
              }`}
            >
              <span
                className={`text-[16px] leading-[22px] whitespace-nowrap ${
                  activeTab === tab.id
                    ? "font-['SF_Pro_Text:Semibold'] text-[#2c6ef2]"
                    : "font-['SF_Pro_Text:Regular'] text-[rgba(0,0,0,0.88)]"
                }`}
              >
                {tab.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ── TAB CONTENT ─────────────────────────── */}
      <div className="flex flex-col flex-1 overflow-y-auto overscroll-contain">
        {activeTab === "access" && <AccessTabContent />}
        {activeTab === "showings" && <ShowingsTabContent />}
        {(activeTab === "contacts" || activeTab === "restrictions") && (
          <div className="flex flex-col items-center justify-center flex-1 p-8">
            <p className="font-['SF_Pro_Text:Regular'] text-[16px] text-[#595D62] text-center">
              {activeTab === "contacts" ? "Contact management" : "Restriction settings"} — not yet designed.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── ACCESS TAB ─────────────────────────────── */
function AccessTabContent() {
  const [notifyStart, setNotifyStart] = useState(true);
  const [notifyEnd, setNotifyEnd] = useState(true);
  const [notifSheet, setNotifSheet] = useState<"start" | "end" | null>(null);
  const [startChannels, setStartChannels] = useState<Record<string, boolean>>({ ...DEFAULT_CHANNELS });
  const [endChannels, setEndChannels]     = useState<Record<string, boolean>>({ ...DEFAULT_CHANNELS });

  useEffect(() => {
    if (Object.values(startChannels).every((v) => !v)) setNotifyStart(false);
  }, [startChannels]);
  useEffect(() => {
    if (Object.values(endChannels).every((v) => !v)) setNotifyEnd(false);
  }, [endChannels]);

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
    <div className="flex flex-col">
      {/* White card panel */}
      <div className="bg-white flex flex-col gap-6 items-center pb-6 pt-8 px-6 w-full flex-1">
        {/* Listing card */}
        <div className="bg-[#f5f5f5] flex items-center p-4 rounded-[16px] w-full">
          <div className="flex flex-1 items-center min-w-0">
            <div className="flex gap-4 items-center">
              <div className="relative rounded-[8px] shrink-0 size-[56px] overflow-hidden">
                <img
                  alt="123 Toronto st."
                  className="absolute inset-0 object-cover rounded-[8px] size-full pointer-events-none"
                  src="/assets/ae23a.png"
                />
              </div>
              <div className="relative shrink-0" style={{ width: 172, height: 43.5 }}>
                <p className="font-['SF_Pro_Text:Semibold'] text-[16px] leading-[22px] text-[#333]">123 Toronto st.</p>
                <p className="font-['SF_Pro_Text:Regular'] text-[14px] leading-[22px] text-[rgba(0,0,0,0.65)] absolute top-[21.5px] left-[0.88px]">
                  $1,000,000
                </p>
              </div>
            </div>
          </div>
          {/* Settings icon */}
          <div className="overflow-clip relative shrink-0 size-[24px]">
            <div className="absolute inset-[8.49%_8.33%_8.17%_8.33%]">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/35814.svg" />
            </div>
          </div>
        </div>

        {/* Access type */}
        <div className="flex flex-col gap-2 w-full">
          <p className="font-['SF_Pro_Text:Medium'] text-[16px] leading-[22px] text-black">Access type</p>
          <div className="bg-white border border-[#8c8c8c] flex gap-2 items-center pl-3 pr-2 py-2 rounded-[6px] w-full">
            <span className="flex-1 font-['SF_Pro_Text:Regular'] text-[17px] leading-[28px] text-black">Supra lockbox</span>
            <div className="relative shrink-0 size-[24px]">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/947da.svg" />
            </div>
          </div>
        </div>

        {/* Select lockbox */}
        <div className="flex flex-col items-start w-full">
          <div className="bg-white border border-[#8c8c8c] flex gap-2 items-center pl-3 pr-2 py-2 rounded-[6px] w-full">
            <span className="flex-1 font-['SF_Pro_Text:Regular'] text-[17px] leading-[28px] text-black">Select lockbox *</span>
            <div className="relative shrink-0 size-[24px]">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/6f956.svg" />
            </div>
          </div>
        </div>

        {/* Add lockbox photo */}
        <div className="bg-[rgba(0,0,0,0.04)] border border-[#cdcdcd] border-dashed flex gap-[6px] items-center justify-center px-3 py-4 rounded-[8px] w-full">
          <div className="relative shrink-0 size-[16px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src="/assets/7efc1.svg" />
          </div>
          <p className="font-['SF_Pro_Text:Regular'] text-[16px] leading-[22px] text-[rgba(0,0,0,0.88)] text-center whitespace-nowrap">
            Add lockbox photo
          </p>
        </div>

        {/* Access instructions */}
        <div className="flex flex-col gap-2 items-start pt-4 w-full">
          <div className="flex flex-col gap-2 w-full">
            <p className="font-['SF_Pro_Text:Medium'] text-[16px] leading-[24px] text-black">
              Access instructions / alarm code{" "}
              <span className="font-['SF_Pro_Text:Regular'] text-[#595d62]">(optional)</span>
            </p>
            <div className="bg-white border border-[#757680] rounded-[8px] h-[82px] w-full" />
          </div>
        </div>

        {/* Notifications */}
        <div className="flex flex-col items-start w-full">
          <AccessNotifRow
            title="Notify me when visit starts"
            checked={notifyStart}
            onToggle={handleToggleStart}
            onEdit={() => setNotifSheet("start")}
            channels={startChannels}
            divider
          />
          <AccessNotifRow
            title="Notify me when visit ends"
            subtitle={"The end time may be estimated if the visitor's location can't be confirmed."}
            checked={notifyEnd}
            onToggle={handleToggleEnd}
            onEdit={() => setNotifSheet("end")}
            channels={endChannels}
            divider={false}
          />
        </div>
      </div>

      {/* Save button */}
      <div className="bg-white flex flex-col items-center justify-center h-[108px] py-4 w-full drop-shadow-[0px_12px_6px_rgba(0,0,0,0.16),0px_0px_0.5px_rgba(0,0,0,0.4)] shrink-0">
        <button className="bg-[#2c6ef2] flex flex-col items-center justify-center px-4 rounded-[4px] h-[40px] w-[323px]">
          <span className="font-['SF_Pro_Text:Semibold'] text-[16px] leading-[22px] text-white">Save</span>
        </button>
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

interface AccessNotifRowProps {
  title: string;
  subtitle?: string;
  checked: boolean;
  onToggle: (v: boolean) => void;
  onEdit: () => void;
  divider: boolean;
  channels: Record<string, boolean>;
}
function AccessNotifRow({ title, subtitle, checked, onToggle, onEdit, divider, channels }: AccessNotifRowProps) {
  const onList  = CHANNEL_ORDER.filter((id) => channels[id]).map((id) => CHANNEL_LABELS[id]);
  const offList = CHANNEL_ORDER.filter((id) => !channels[id]).map((id) => CHANNEL_LABELS[id]);
  const allOff  = onList.length === 0;
  const allOn   = offList.length === 0;

  return (
    <div className={`flex items-start justify-between py-4 w-full ${divider ? "border-b border-[#f0f0f0]" : ""}`}>
      <div className="flex flex-col gap-3 items-start flex-1 mr-3">
        <div className="flex flex-col gap-1">
          <p className="font-['SF_Pro_Text:Semibold'] text-[16px] leading-[22px] text-[rgba(0,0,0,0.85)]">
            {title}
          </p>
          {subtitle && (
            <p className="font-['SF_Pro_Text:Regular_Italic'] italic text-[14px] leading-[1.4] text-[#585e72]">
              {subtitle}
            </p>
          )}
        </div>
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

/* ─── SHOWINGS TAB ───────────────────────────── */
function ShowingsTabContent() {
  const [hours, setHours] = useState(1);
  const [minutes] = useState(0);
  const [overnightRequired, setOvernightRequired] = useState(false);
  const [duration, setDuration] = useState("1 Hour");
  const [allowOverlap, setAllowOverlap] = useState(true);
  const [notifyOverlap, setNotifyOverlap] = useState(true);
  const [approval, setApproval] = useState<"seller" | "la">("seller");
  const durationOptions = ["15 Mins", "30 Mins", "45 Mins", "1 Hour", "Custom"];

  return (
    <div className="flex flex-col drop-shadow-[0px_8px_12px_rgba(0,0,0,0.16),0px_0px_0.5px_rgba(0,0,0,0.4)]">
      <div className="bg-white flex flex-col gap-6 items-start pb-6 pt-8 px-6 w-full">
        <p className="font-['SF_Pro_Text:Semibold'] text-[18px] leading-[24px] text-black">Showings</p>

        {/* Min notice */}
        <div className="flex flex-col gap-3 w-full">
          <p className="font-['SF_Pro_Text:Regular'] text-[14px] leading-[1.4] text-[#595D62]">Minimum Notice</p>
          <div className="flex items-center gap-3">
            <div className="size-[10px] rounded-full bg-[#2c6ef2] shrink-0" />
            <div className="bg-[#f5f5f5] flex items-center justify-center rounded-[8px] w-[52px] h-[40px]">
              <span className="font-['SF_Pro_Text:Semibold'] text-[16px] text-black">{hours}</span>
            </div>
            <span className="font-['SF_Pro_Text:Regular'] text-[16px] text-[#595D62]">Hours</span>
            <div className="bg-[#f5f5f5] flex items-center justify-center rounded-[8px] w-[52px] h-[40px]">
              <span className="font-['SF_Pro_Text:Semibold'] text-[16px] text-black">{minutes}</span>
            </div>
            <span className="font-['SF_Pro_Text:Regular'] text-[16px] text-[#595D62]">Minutes</span>
          </div>
          {/* Overnight toggle */}
          <div className="flex items-center gap-3">
            <div
              onClick={() => setOvernightRequired(!overnightRequired)}
              className={`flex items-center justify-center rounded-full size-[20px] border-2 shrink-0 cursor-pointer ${
                overnightRequired ? "border-[#2c6ef2] bg-[#2c6ef2]" : "border-[#BFBFBF] bg-white"
              }`}
            >
              {overnightRequired && (
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </div>
            <span className="font-['SF_Pro_Text:Regular'] text-[16px] leading-[22px] text-black">Overnight Notice Required</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="#8C8C8C" strokeWidth="1.5"/>
              <path d="M12 8v.01M12 11v5" stroke="#8C8C8C" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
        </div>

        {/* Max duration */}
        <div className="flex flex-col gap-3 w-full">
          <p className="font-['SF_Pro_Text:Regular'] text-[14px] leading-[1.4] text-[#595D62]">Max Duration</p>
          <div className="flex items-center gap-2 flex-wrap">
            {durationOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => setDuration(opt)}
                className={`px-3 py-2 rounded-[6px] border text-[14px] font-['SF_Pro_Text:Regular'] transition-colors ${
                  duration === opt ? "border-[#2c6ef2] text-[#2c6ef2] bg-white" : "border-[#E9E9E9] text-[#2b2b2b] bg-white"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Allow overlapping */}
        <div className="flex items-center justify-between w-full">
          <span className="font-['SF_Pro_Text:Regular'] text-[16px] leading-[22px] text-black">Allow overlapping showings</span>
          <Toggle checked={allowOverlap} onChange={setAllowOverlap} />
        </div>
        {allowOverlap && (
          <div className="bg-white border border-[#8c8c8c] flex gap-2 items-center pl-3 pr-2 py-2 rounded-[6px] w-full">
            <span className="flex-1 font-['SF_Pro_Text:Regular'] text-[16px] leading-[22px] text-black">Max 2 overlapping showings</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M6 9l6 6 6-6" stroke="#595D62" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        )}
        <div className="flex items-center justify-between w-full">
          <span className="font-['SF_Pro_Text:Regular'] text-[16px] leading-[22px] text-black">Notify agents if overlapping</span>
          <Toggle checked={notifyOverlap} onChange={setNotifyOverlap} />
        </div>

        {/* Divider */}
        <div className="h-px bg-[#f0f0f0] w-full" />

        {/* Showing Approval */}
        <div className="flex flex-col gap-3 w-full">
          <p className="font-['SF_Pro_Text:Regular'] text-[14px] leading-[1.4] text-[#595D62]">Showing Approval</p>
          {[
            { id: "seller" as const, label: "Sellers / Listing Contacts" },
            { id: "la" as const, label: "LA to confirm" },
          ].map((opt) => (
            <div key={opt.id} className="flex items-center gap-3 cursor-pointer" onClick={() => setApproval(opt.id)}>
              <div
                className={`flex items-center justify-center rounded-full size-[20px] border-2 shrink-0 ${
                  approval === opt.id ? "border-[#2c6ef2] bg-[#2c6ef2]" : "border-[#BFBFBF] bg-white"
                }`}
              >
                {approval === opt.id && <div className="size-[8px] rounded-full bg-white" />}
              </div>
              <span className="font-['SF_Pro_Text:Regular'] text-[16px] leading-[22px] text-black">{opt.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Save */}
      <div className="bg-white flex flex-col items-center justify-center h-[108px] py-4 w-full drop-shadow-[0px_12px_6px_rgba(0,0,0,0.16),0px_0px_0.5px_rgba(0,0,0,0.4)] shrink-0">
        <button className="bg-[#2c6ef2] flex flex-col items-center justify-center px-4 rounded-[4px] h-[40px] w-[323px]">
          <span className="font-['SF_Pro_Text:Semibold'] text-[16px] leading-[22px] text-white">Save</span>
        </button>
      </div>
    </div>
  );
}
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
function fmt(arr: string[]) {
  if (arr.length === 0) return "";
  if (arr.length === 1) return arr[0];
  if (arr.length === 2) return `${arr[0]} and ${arr[1]}`;
  return arr.slice(0, -1).join(", ") + ", and " + arr[arr.length - 1];
}
