"use client";

import {
  FilePickerField,
  ImagePickerField,
  TextAreaField,
  TextField,
} from "../form-fields";
import { toImageItem } from "../../utils/property-form";

import type {
  PropertyFormErrors,
  PropertyFormValues,
  StringFieldKey,
  UpdateField,
} from "../../types/property-form.types";

type StepProps = {
  values: PropertyFormValues;
  errors: PropertyFormErrors;
  update: UpdateField;
};

const grid = "grid gap-x-12 gap-y-6 sm:grid-cols-2";

type TextFieldConfig = {
  name: StringFieldKey;
  label: string;
  type?: "text" | "number" | "url";
  required?: boolean;
};

function renderTextFields(
  fields: TextFieldConfig[],
  { values, errors, update }: StepProps,
) {
  return fields.map(({ name, label, type, required = true }) => (
    <TextField
      key={name}
      id={`property-${name}`}
      label={label}
      type={type}
      required={required}
      value={values[name]}
      onChange={(value) => update(name, value)}
      error={errors[name]}
      placeholder={`ادخل ${label}`}
    />
  ));
}

/* ---------- Step 1: نوع العقار ---------- */

// First field sits on the right in RTL, same as the Figma.
const step1Fields: TextFieldConfig[] = [
  { name: "dealName", label: "اسم الصفقة" },
  { name: "city", label: "المدينة" },
  { name: "district", label: "الحي" },
  { name: "dealType", label: "نوع الصفقة" },
  { name: "propertyType", label: "نوع العقار" },
  { name: "streetName", label: "اسم الشارع" },
];

export function PropertyTypeStep(props: StepProps) {
  const { values, errors, update } = props;

  return (
    <div className={grid}>
      {renderTextFields(step1Fields, props)}

      <ImagePickerField
        id="property-main-image"
        label="الصورة الرئيسية للعقار"
        required
        items={values.mainImage ? [values.mainImage] : []}
        onAdd={(files) => files[0] && update("mainImage", toImageItem(files[0]))}
        onRemove={() => update("mainImage", null)}
        error={errors.mainImage}
      />

      <ImagePickerField
        id="property-gallery"
        label="رفع صور العقار"
        required
        multiple
        items={values.gallery}
        onAdd={(files) =>
          update("gallery", [
            ...values.gallery,
            ...files.map((file, index) => toImageItem(file, index)),
          ])
        }
        onRemove={(id) =>
          update(
            "gallery",
            values.gallery.filter((item) => item.id !== id),
          )
        }
        error={errors.gallery}
      />

      <TextAreaField
        id="property-description"
        label="وصف العقار"
        required
        value={values.description}
        onChange={(value) => update("description", value)}
        error={errors.description}
        placeholder="ادخل وصف العقار"
      />

      <TextField
        id="property-youtube"
        label="رابط اليوتيوب"
        type="url"
        required
        value={values.youtubeUrl}
        onChange={(value) => update("youtubeUrl", value)}
        error={errors.youtubeUrl}
        placeholder="https://www.youtube.com/watch?v=..."
      />
    </div>
  );
}

/* ---------- Step 2: تفاصيل العقار ---------- */

const step2Fields: TextFieldConfig[] = [
  { name: "north", label: "شمالاً" },
  { name: "south", label: "جنوباً" },
  { name: "east", label: "شرقاً" },
  { name: "west", label: "غرباً" },
  { name: "area", label: "مساحة العقار (م²)", type: "number" },
  { name: "landNumber", label: "رقم الارض" },
  { name: "planNumber", label: "رقم المخطط" },
  { name: "streetsCount", label: "عدد الشوارع", type: "number" },
  { name: "deedNumber", label: "رقم الصك" },
  { name: "notes", label: "ملاحظة اضافية" },
];

const disputeOptions = [
  { value: "no", label: "لا يوجد" },
  { value: "yes", label: "يوجد" },
] as const;

export function PropertyDetailsStep(props: StepProps) {
  const { values, errors, update } = props;

  return (
    <div className={grid}>
      {renderTextFields(step2Fields, props)}

      <fieldset aria-describedby="property-disputes-error">
        <legend className="mb-3 text-sm font-medium text-[#101D3A]">
          هل يوجد نزاعات <span className="ms-1 text-[#E5482D]">*</span>
        </legend>

        <div className="flex items-center gap-8">
          {disputeOptions.map(({ value, label }) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-sm text-[#101D3A]"
            >
              <input
                type="radio"
                name="hasDisputes"
                value={value}
                checked={values.hasDisputes === value}
                onChange={() => update("hasDisputes", value)}
                className="size-5 cursor-pointer accent-[#E5482D]"
              />
              {label}
            </label>
          ))}
        </div>

        {errors.hasDisputes && (
          <p id="property-disputes-error" role="alert" className="mt-1.5 text-xs text-[#E5372E]">
            {errors.hasDisputes}
          </p>
        )}
      </fieldset>
    </div>
  );
}

/* ---------- Step 3: تفاصيل المزاد ---------- */

export function AuctionDetailsStep(props: StepProps) {
  const { values, errors, update } = props;

  return (
    <div className={grid}>
      <TextField
        id="property-start-date"
        label="تاريخ بداية المزاد"
        type="datetime-local"
        required
        value={values.startDate}
        onChange={(value) => update("startDate", value)}
        error={errors.startDate}
      />

      <TextField
        id="property-end-date"
        label="تاريخ نهاية المزاد"
        type="datetime-local"
        required
        value={values.endDate}
        onChange={(value) => update("endDate", value)}
        error={errors.endDate}
      />

      <TextField
        id="property-opening-price"
        label="سعر افتتاح المزاد"
        type="number"
        required
        value={values.openingPrice}
        onChange={(value) => update("openingPrice", value)}
        error={errors.openingPrice}
        placeholder="ادخل سعر افتتاح المزاد"
      />

      <TextField
        id="property-bid-step"
        label="سعر فرق السوم"
        type="number"
        required
        value={values.bidStep}
        onChange={(value) => update("bidStep", value)}
        error={errors.bidStep}
        placeholder="ادخل سعر فرق السوم"
      />

      <TextField
        id="property-closing-price"
        label={
          <>
            سعر اغلاق المزاد{" "}
            <span className="text-xs font-normal text-gray-500">
              (خيار لوضع حد لاغلاق المزاد)
            </span>
          </>
        }
        type="number"
        value={values.closingPrice}
        onChange={(value) => update("closingPrice", value)}
        placeholder="ادخل سعر اغلاق المزاد"
      />

      <TextField
        id="property-deposit"
        label={
          <>
            العربون{" "}
            <span className="text-xs font-normal text-gray-500">
              (عربون دخول محدد)
            </span>
          </>
        }
        type="number"
        required
        value={values.deposit}
        onChange={(value) => update("deposit", value)}
        error={errors.deposit}
        placeholder="ادخل مبلغ العربون"
      />

      <FilePickerField
        id="property-attachment"
        label="مرفقات"
        required
        fileName={values.attachment?.name ?? null}
        onChange={(file) =>
          update("attachment", file ? { name: file.name, file } : null)
        }
        error={errors.attachment}
        placeholder="ادخل الملف"
      />
    </div>
  );
}
