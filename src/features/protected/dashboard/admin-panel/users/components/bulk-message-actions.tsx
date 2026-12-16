"use client";

import { Bell, Mail, MessageSquareText } from "lucide-react";

import type { MessageChannel } from "../types/users.types";

type BulkMessageActionsProps = {
  selectedCount: number;
  onSelect: (channel: MessageChannel) => void;
};

// First button sits on the right in RTL, same as the Figma.
const actions: Array<{
  channel: MessageChannel;
  label: string;
  icon: typeof Bell;
  colorClass: string;
}> = [
  {
    channel: "sms",
    label: "ارسال رسالة نصية",
    icon: MessageSquareText,
    colorClass: "bg-[#1F5BE0]",
  },
  {
    channel: "email",
    label: "ارسال بريد الكتروني",
    icon: Mail,
    colorClass: "bg-[#4CAF2E]",
  },
  {
    channel: "notification",
    label: "ارسال اشعار",
    icon: Bell,
    colorClass: "bg-[#EEA820]",
  },
];

/** The three buttons act on the rows selected in the table. */
export function BulkMessageActions({
  selectedCount,
  onSelect,
}: BulkMessageActionsProps) {
  const disabled = selectedCount === 0;

  return (
    <div className="flex flex-wrap items-center gap-3">
      {actions.map(({ channel, label, icon: Icon, colorClass }) => (
        <button
          key={channel}
          type="button"
          disabled={disabled}
          title={disabled ? "اختر مستخدمًا واحدًا على الأقل" : undefined}
          onClick={() => onSelect(channel)}
          className={`inline-flex h-12 items-center justify-center gap-2 rounded-lg px-6 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 ${colorClass}`}
        >
          <Icon size={20} />
          {label}
        </button>
      ))}

      {selectedCount > 0 && (
        <span className="text-xs text-gray-500">
          تم تحديد {selectedCount.toLocaleString("en-US")}
        </span>
      )}
    </div>
  );
}