"use client";

import { fieldInputClass, fieldLabelClass } from "./dashboard-modal";

import type { LookupNameValues } from "../types/lookup.types";

type LookupNameFieldsProps = LookupNameValues & {
  /** keeps input ids unique when two forms are on screen (nested modals) */
  idPrefix: string;
  onChange: (field: keyof LookupNameValues, value: string) => void;
};

/** The "name in Arabic / name in English" pair used by every settings form. */
export function LookupNameFields({
  idPrefix,
  nameAr,
  nameEn,
  onChange,
}: LookupNameFieldsProps) {
  return (
    <>
      <div>
        <label htmlFor={`${idPrefix}-name-ar`} className={fieldLabelClass}>
          الاسم بالعربي
        </label>
        <input
          id={`${idPrefix}-name-ar`}
          value={nameAr}
          onChange={(event) => onChange("nameAr", event.target.value)}
          placeholder="ادخل الاسم باللغة العربية"
          className={fieldInputClass}
        />
      </div>

      <div>
        <label htmlFor={`${idPrefix}-name-en`} className={fieldLabelClass}>
          الاسم بالانجليزي
        </label>
        <input
          id={`${idPrefix}-name-en`}
          value={nameEn}
          onChange={(event) => onChange("nameEn", event.target.value)}
          placeholder="ادخل الاسم باللغة الانجليزية"
          className={fieldInputClass}
        />
      </div>
    </>
  );
}
