"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { faqCategories, faqs } from "../data/faq.data";
import type { FaqCategoryId } from "../types/faq.types";
import { FaqList } from "./faq-accordion";

export function FaqExplorer() {
  const [activeCategory, setActiveCategory] = useState<FaqCategoryId>(
    faqCategories[0].id,
  );
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const search = query.trim().toLowerCase();

    return faqs.filter(
      (faq) =>
        faq.categoryId === activeCategory &&
        (!search ||
          faq.question.toLowerCase().includes(search) ||
          faq.answer.toLowerCase().includes(search)),
    );
  }, [activeCategory, query]);

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr] lg:items-start">
      {/* Categories */}
      <nav
        aria-label="تصنيفات الأسئلة"
        className="flex gap-2 overflow-x-auto rounded-xl border border-gray-100 bg-white p-3 shadow-[0_2px_14px_rgba(16,29,58,0.06)] lg:flex-col lg:overflow-visible"
      >
        {faqCategories.map(({ id, label, icon: Icon }) => {
          const isActive = id === activeCategory;

          return (
            <button
              key={id}
              type="button"
              aria-current={isActive ? "true" : undefined}
              onClick={() => setActiveCategory(id)}
              className={`flex shrink-0 items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                isActive
                  ? "bg-[#FDF3DC] text-[#EEA820]"
                  : "text-gray-500 hover:bg-gray-50 hover:text-[#101D3A]"
              }`}
            >
              <Icon size={20} aria-hidden="true" className="shrink-0" />
              <span className="whitespace-nowrap">{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Search + list */}
      <div className="min-w-0">
        <div className="relative mb-4">
          <Search
            size={20}
            aria-hidden="true"
            className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="ابحث عن سؤال معين"
            aria-label="ابحث عن سؤال معين"
            className="h-14 w-full rounded-xl bg-[#F6F6F6] ps-12 pe-4 text-sm text-[#101D3A] outline-none transition-shadow placeholder:text-gray-400 focus:ring-2 focus:ring-[#EEA820]/40"
          />
        </div>

        {items.length > 0 ? (
          <FaqList
            key={activeCategory}
            items={items}
            defaultOpenId={items[0]?.id}
          />
        ) : (
          <div className="rounded-xl border border-dashed border-gray-300 py-12 text-center">
            <p className="text-sm text-gray-500">
              لا توجد نتائج مطابقة لبحثك.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}