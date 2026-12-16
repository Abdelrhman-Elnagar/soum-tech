"use client";

import { useState } from "react";

import {
  UserModalActions,
  UserModalShell,
  fieldInputClass,
  fieldLabelClass,
} from "./user-modal-shell";

import type { MessageChannel } from "../types/users.types";

type MessageModalProps = {
  channel: MessageChannel;
  recipientsCount: number;
  isLoading: boolean;
  onConfirm: (values: { subject?: string; message: string }) => void;
  onCancel: () => void;
};

const channelConfig: Record<
  MessageChannel,
  { title: string; hasSubject: boolean }
> = {
  sms: { title: "إرسال رسالة نصية", hasSubject: false },
  email: { title: "إرسال بريد إلكتروني", hasSubject: true },
  notification: { title: "إرسال إشعار", hasSubject: true },
};

/** Mount it only while open (parent renders it conditionally) so the fields reset. */
export function MessageModal({
  channel,
  recipientsCount,
  isLoading,
  onConfirm,
  onCancel,
}: MessageModalProps) {
  const { title, hasSubject } = channelConfig[channel];
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const isValid = message.trim() !== "" && (!hasSubject || subject.trim() !== "");

  return (
    <UserModalShell
      titleId="send-message-title"
      title={title}
      isLoading={isLoading}
      onCancel={onCancel}
    >
      <p className="mt-3 text-center text-xs text-gray-500">
        سيتم الإرسال إلى {recipientsCount.toLocaleString("en-US")} مستخدم
      </p>

      <div className="mt-8 space-y-5">
        {hasSubject && (
          <div>
            <label htmlFor="message-subject" className={fieldLabelClass}>
              العنوان
            </label>
            <input
              id="message-subject"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              placeholder="ادخل العنوان"
              className={fieldInputClass}
            />
          </div>
        )}

        <div>
          <label htmlFor="message-body" className={fieldLabelClass}>
            الرسالة
          </label>
          <textarea
            id="message-body"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="ادخل الرسالة"
            rows={hasSubject ? 4 : 7}
            className="mt-2 w-full resize-none rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm text-[#101D3A] outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#EEA820]/50"
          />
        </div>
      </div>

      <UserModalActions
        confirmLabel="إرسال"
        loadingLabel="جاري الإرسال..."
        isLoading={isLoading}
        confirmDisabled={!isValid}
        onConfirm={() =>
          onConfirm({
            subject: hasSubject ? subject.trim() : undefined,
            message: message.trim(),
          })
        }
        onCancel={onCancel}
      />
    </UserModalShell>
  );
}