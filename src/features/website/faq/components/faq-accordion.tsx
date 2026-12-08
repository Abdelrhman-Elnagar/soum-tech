"use client";

import { useState } from "react";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";

import type { FaqItem as FaqItemType } from "../types/faq.types";

type FaqItemProps = {
  item: FaqItemType;
  isOpen: boolean;
  onToggle: () => void;
};

function FaqItem({ item, isOpen, onToggle }: FaqItemProps) {
  const buttonId = `faq-button-${item.id}`;
  const panelId = `faq-panel-${item.id}`;

  return (
    <div className="rounded-xl border border-gray-100 bg-white shadow-[0_2px_14px_rgba(16,29,58,0.06)]">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center gap-3 px-5 py-5 text-start"
        >
          <MessageCircleQuestion
            size={26}
            aria-hidden="true"
            className="shrink-0 text-[#EEA820]"
          />

          <span className="flex-1 text-sm font-bold text-[#101D3A]">
            {item.question}
          </span>

          <ChevronDown
            size={18}
            aria-hidden="true"
            className={`shrink-0 text-gray-400 transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows] duration-300 ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="mx-5 border-t border-gray-100 pb-5 pt-4 text-sm leading-7 text-[#444]">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

type FaqListProps = {
  items: FaqItemType[];
  defaultOpenId?: string | null;
};

export function FaqList({ items, defaultOpenId = null }: FaqListProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);

  return (
    <div className="flex flex-col gap-3">
      {items.map((item) => (
        <FaqItem
          key={item.id}
          item={item}
          isOpen={openId === item.id}
          onToggle={() => setOpenId(openId === item.id ? null : item.id)}
        />
      ))}
    </div>
  );
}