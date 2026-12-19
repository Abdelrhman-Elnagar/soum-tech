"use client";

import { CirclePlus } from "lucide-react";

import {
  FilePickerField,
  ImagePickerField,
  RadioGroupField,
  TextAreaField,
  TextField,
} from "../../../shared/components/form-fields";
import { emptyContract, toImageItem } from "../utils/my-auctions-form";

import { ContractCard } from "./contract-card";

import type {
  ContractValues,
  MyPropertyFormErrors,
  MyPropertyFormValues,
  StringFieldKey,
  UpdateField,
} from "../types/my-auctions.types";

type StepProps = {
  values: MyPropertyFormValues;
  errors: MyPropertyFormErrors;
  update: UpdateField;
};

const grid = "grid gap-x-12 gap-y-6 sm:grid-cols-2";

type TextFieldConfig = {
  name: StringFieldKey;
  label: string;
  type?: "text" | "number" | "url";
  required?: boolean;
};

type TopLevelErrorKey = Exclude<keyof MyPropertyFormValues, "contracts">;

function renderTextFields(fields: TextFieldConfig[], { values, errors, update }: StepProps) {
  return fields.map(({ name, label, type, required = true }) => (
    <TextField
      key={name}
      id={`my-property-${name}`}
      label={label}
      type={type}
      required={required}
      value={values[name]}
      onChange={(value) => update(name, value)}
      error={errors[name as TopLevelErrorKey]}
      placeholder={`ادخل ${label}`}
    />
  ));
}

const yesNo = [
  { value: "no", label: "لا يوجد" },
  { value: "yes", label: "يوجد" },
] as const;

const leasedOptions = [
  { value: "yes", label: "نعم هناك تأجير" },
  { value: "no", label: "لا غير مؤجر" },
] as const;

/* ---------- Step 1: نوع العقار ---------- */

// First field sits on the right in RTL, same as the Figma.
const step1Fields: TextFieldConfig[] = [
  { name: "assetName", label: "اسم الاصل" },
  { name: "city", label: "المدينة" },
  { name: "district", label: "الحي" },
  { name: "auctionType", label: "نوع المزاد" },
  { name: "propertyType", label: "نوع العقار" },
  { name: "streetName", label: "اسم الشارع" },
];

export function PropertyTypeStep(props: StepProps) {
  const { values, errors, update } = props;

  return (
    <div className={grid}>
      {renderTextFields(step1Fields, props)}

      <ImagePickerField
        id="my-property-main-image"
        label="الصورة الخارجية للعقار"
        required
        placeholder="ادخل ملف الصورة"
        items={values.mainImage ? [values.mainImage] : []}
        onAdd={(files) => files[0] && update("mainImage", toImageItem(files[0]))}
        onRemove={() => update("mainImage", null)}
        error={errors.mainImage}
      />

      <ImagePickerField
        id="my-property-gallery"
        label="رفع صور العقار"
        required
        multiple
        placeholder="ادخل ملفات الصور"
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
        id="my-property-description"
        label="وصف العقار"
        required
        rows={3}
        value={values.description}
        onChange={(value) => update("description", value)}
        error={errors.description}
        placeholder="ادخل وصف العقار"
      />

      <TextField
        id="my-property-youtube"
        label="رابط اليوتيوب"
        type="url"
        required
        value={values.youtubeUrl}
        onChange={(value) => update("youtubeUrl", value)}
        error={errors.youtubeUrl}
        placeholder="https://www.youtube.com/watch?v=..."
      />

      {/* TODO: swap for a map picker if the product wants one (the Figma only shows an input) */}
      <TextField
        id="my-property-location"
        label="ادخل الموقع"
        required
        value={values.location}
        onChange={(value) => update("location", value)}
        error={errors.location}
        placeholder="رابط الموقع على الخريطة"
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

export function PropertyDetailsStep(props: StepProps) {
  const { values, errors, update } = props;

  const updateContract: (
    id: string,
  ) => <K extends keyof ContractValues>(key: K, value: ContractValues[K]) => void =
    (id) => (key, value) =>
      update(
        "contracts",
        values.contracts.map((contract) =>
          contract.id === id ? { ...contract, [key]: value } : contract,
        ),
      );

  const handleLeasedChange = (value: "yes" | "no") => {
    update("isLeased", value);

    // the first contract box opens ready to fill, as in the Figma
    if (value === "yes" && values.contracts.length === 0) {
      update("contracts", [emptyContract()]);
    }
  };

  return (
    <div className="space-y-8">
      <div className={grid}>
        {renderTextFields(step2Fields, props)}

        <RadioGroupField
          name="hasDisputes"
          legend="هل يوجد نزاعات"
          required
          options={yesNo}
          value={values.hasDisputes}
          onChange={(value) => update("hasDisputes", value)}
          error={errors.hasDisputes}
          className="sm:col-span-2"
        />

        <RadioGroupField
          name="isLeased"
          legend="هل العقار او وحدات منه مؤجرة؟"
          required
          options={leasedOptions}
          value={values.isLeased}
          onChange={handleLeasedChange}
          error={errors.isLeased}
          className="sm:col-span-2"
        />
      </div>

      {values.isLeased === "yes" && (
        <div className="space-y-5">
          {values.contracts.map((contract) => (
            <ContractCard
              key={contract.id}
              contract={contract}
              errors={errors.contracts?.[contract.id] ?? {}}
              onChange={updateContract(contract.id)}
              onRemove={
                values.contracts.length > 1
                  ? () =>
                      update(
                        "contracts",
                        values.contracts.filter((item) => item.id !== contract.id),
                      )
                  : undefined
              }
            />
          ))}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => update("contracts", [...values.contracts, emptyContract()])}
              className="inline-flex h-12 min-w-56 items-center justify-center gap-2 rounded-lg border border-[#E5482D] bg-white px-6 text-sm text-[#E5482D] transition-colors hover:bg-orange-50"
            >
              <CirclePlus size={18} />
              إضافة عقد آخر
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Step 3: تفاصيل المزاد ---------- */

export function AuctionDetailsStep(props: StepProps) {
  const { values, errors, update } = props;

  return (
    <div className={grid}>
      <TextField
        id="my-property-start-date"
        label="موعد بداية المزاد"
        type="datetime-local"
        required
        value={values.startDate}
        onChange={(value) => update("startDate", value)}
        error={errors.startDate}
      />

      <TextField
        id="my-property-end-date"
        label="موعد نهاية المزاد"
        type="datetime-local"
        required
        value={values.endDate}
        onChange={(value) => update("endDate", value)}
        error={errors.endDate}
      />

      {/* The Figma repeats "تاريخ نهاية المزاد" here - treated as a copy/paste slip for سعر افتتاح المزاد (as in the admin form). */}
      <TextField
        id="my-property-opening-price"
        label="سعر افتتاح المزاد"
        type="number"
        required
        value={values.openingPrice}
        onChange={(value) => update("openingPrice", value)}
        error={errors.openingPrice}
        placeholder="ادخل سعر افتتاح المزاد"
      />

      <TextField
        id="my-property-bid-step"
        label="سعر فرق السوم"
        type="number"
        required
        value={values.bidStep}
        onChange={(value) => update("bidStep", value)}
        error={errors.bidStep}
        placeholder="ادخل سعر فرق السوم"
      />

      <TextField
        id="my-property-closing-price"
        label={
          <>
            سعر اغلاق المزاد{" "}
            <span className="text-xs font-normal text-gray-500">(خيار لوضع حد لاغلاق المزاد)</span>
          </>
        }
        type="number"
        value={values.closingPrice}
        onChange={(value) => update("closingPrice", value)}
        placeholder="ادخل سعر اغلاق المزاد"
      />

      <TextField
        id="my-property-deposit"
        label={
          <>
            العربون <span className="text-xs font-normal text-gray-500">(عربون دخول محدد)</span>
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
        id="my-property-attachment"
        label="مرفقات"
        required
        fileName={values.attachment?.name ?? null}
        onChange={(file) => update("attachment", file ? { name: file.name, file } : null)}
        error={errors.attachment}
        placeholder="ادخل الملف"
      />
    </div>
  );
}
