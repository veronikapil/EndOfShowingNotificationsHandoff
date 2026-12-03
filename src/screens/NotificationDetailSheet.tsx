import React from "react";
import Toggle from "../components/Toggle";
import CloseButton from "../components/CloseButton";

type NotificationType = "start" | "end";

interface NotificationDetailSheetProps {
  type: NotificationType;
  onClose: () => void;
  channels: Record<string, boolean>;
  onChannelsChange: (channels: Record<string, boolean>) => void;
}

const channels = [
  {
    id: "inapp",
    label: "In-app notifications",
    description: "Delivered in the app's notification centre",
    defaultOn: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="#1a1b21" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="#1a1b21" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "push",
    label: "Push notifications",
    description: "Immediately pushed to your device",
    defaultOn: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="5" y="2" width="14" height="20" rx="2" stroke="#1a1b21" strokeWidth="1.8"/>
        <path d="M2 12l3-3m0 0l3 3m-3-3v8" stroke="#1a1b21" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    id: "sms",
    label: "SMS",
    description: "Delivered as a text message",
    defaultOn: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10z" stroke="#1a1b21" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="9" cy="11" r="1" fill="#1a1b21"/>
        <circle cx="12" cy="11" r="1" fill="#1a1b21"/>
        <circle cx="15" cy="11" r="1" fill="#1a1b21"/>
      </svg>
    ),
  },
  {
    id: "email",
    label: "Email",
    description: "Sent to your email",
    defaultOn: false,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="4" width="20" height="16" rx="2" stroke="#1a1b21" strokeWidth="1.8"/>
        <path d="M2 7l10 7 10-7" stroke="#1a1b21" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
];

export default function NotificationDetailSheet({ type, onClose, channels: states, onChannelsChange }: NotificationDetailSheetProps) {
  const toggle = (id: string) => onChannelsChange({ ...states, [id]: !states[id] });

  const title = type === "start" ? "Start of showings notification" : "End of showings notification";
  const subtitle =
    type === "start"
      ? "You'll get notified when a showing for this listing started"
      : "You'll get notified when a showing for this listing ended";

  return (
    <div className="fixed inset-0 z-[60] flex flex-col">
      {/* Backdrop */}
      <div className="flex-1 bg-black/45" onClick={onClose} />
      {/* Sheet */}
      <div className="bg-white w-full rounded-t-[16px] flex flex-col overflow-hidden">
        <div className="flex flex-col px-6 pt-6 pb-8 gap-4">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-1 flex-1 mr-4">
              <p className="font-['SF_Pro_Text:Semibold'] text-[20px] leading-[28px] text-black">
                {title}
              </p>
              <p className="font-['SF_Pro_Text:Regular'] text-[14px] leading-[1.4] text-[#595d62]">
                {subtitle}
              </p>
            </div>
            <CloseButton onClick={onClose} className="mt-0.5" />
          </div>

          {/* Channel rows */}
          <div className="flex flex-col divide-y divide-[#f0f0f0]">
            {channels.map((c) => (
              <div key={c.id} className="flex items-center justify-between py-4 gap-3">
                <div className="flex items-start gap-3">
                  <div className="shrink-0 mt-0.5">{c.icon}</div>
                  <div className="flex flex-col gap-0.5">
                    <p className="font-['SF_Pro_Text:Semibold'] text-[16px] leading-[22px] text-[rgba(0,0,0,0.85)]">
                      {c.label}
                    </p>
                    <p className="font-['SF_Pro_Text:Regular'] text-[14px] leading-[1.4] text-[#595d62]">
                      {c.description}
                    </p>
                  </div>
                </div>
                <Toggle checked={!!states[c.id]} onChange={() => toggle(c.id)} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
