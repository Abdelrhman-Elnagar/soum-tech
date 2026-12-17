"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { savePropertyForm } from "../../services/auctions-admin.service";
import {
  firstInvalidStep,
  hasErrors,
  validateStep,
  wizardSteps,
} from "../../utils/property-form";

import { WizardStepper } from "./wizard-stepper";
import {
  AuctionDetailsStep,
  PropertyDetailsStep,
  PropertyTypeStep,
} from "./wizard-steps";

import type {
  PropertyFormMode,
  PropertyFormValues,
  UpdateField,
} from "../../types/property-form.types";

type PropertyWizardProps = {
  mode: PropertyFormMode;
  auctionId: string;
  propertyId?: string;
  /** current data for edit, empty values for add */
  initialValues: PropertyFormValues;
  /** where to go after saving or when pressing رجوع on the first step */
  backHref: string;
};

const stepComponents = [PropertyTypeStep, PropertyDetailsStep, AuctionDetailsStep];

const primaryButton =
  "inline-flex h-12 min-w-56 items-center justify-center rounded-lg bg-[#EEA820] px-8 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50";
const secondaryButton =
  "inline-flex h-12 min-w-28 items-center justify-center rounded-lg border border-gray-300 bg-white px-6 text-sm text-gray-500 transition-colors hover:bg-gray-50 disabled:opacity-60";

/**
 * The 3-step form used to edit an auction, edit a property and add a property.
 * All values live here, so going back to an earlier step keeps what was typed.
 */
export function PropertyWizard({
  mode,
  auctionId,
  propertyId,
  initialValues,
  backHref,
}: PropertyWizardProps) {
  const router = useRouter();

  const [values, setValues] = useState(initialValues);
  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const [showErrors, setShowErrors] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isLastStep = step === wizardSteps.length - 1;
  const StepComponent = stepComponents[step];
  const errors = showErrors ? validateStep(step, values) : {};

  const update: UpdateField = (key, value) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  const goNext = () => {
    if (hasErrors(validateStep(step, values))) {
      setShowErrors(true);
      return;
    }

    setShowErrors(false);
    setStep(step + 1);
    setMaxStep((prev) => Math.max(prev, step + 1));
  };

  const goBack = () => {
    setShowErrors(false);
    setStep(step - 1);
  };

  const handleSubmit = async () => {
    // an earlier step may have been emptied after it was completed
    const invalidStep = firstInvalidStep(values);

    if (invalidStep !== -1) {
      setStep(invalidStep);
      setShowErrors(true);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await savePropertyForm({
        mode,
        auctionId,
        propertyId,
        values,
      });

      if (response.success) {
        router.push(backHref);
        router.refresh();
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <WizardStepper
        current={step}
        maxStep={maxStep}
        onSelect={(index) => {
          setShowErrors(false);
          setStep(index);
        }}
      />

      <div className="p-6 sm:p-10">
        <StepComponent values={values} errors={errors} update={update} />

        {/* Buttons sit on the left (the end side in RTL), same as the Figma */}
        <div className="mt-10 flex flex-wrap items-center justify-end gap-5">
          {isLastStep ? (
            <>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className={primaryButton}
              >
                {isSubmitting
                  ? "جاري الحفظ..."
                  : mode === "add-property"
                    ? "إضافة"
                    : "تعديل"}
              </button>

              <button
                type="button"
                onClick={goBack}
                disabled={isSubmitting}
                className={secondaryButton}
              >
                رجوع
              </button>
            </>
          ) : (
            <>
              <button type="button" onClick={goNext} className={primaryButton}>
                التالي
              </button>

              {step === 0 ? (
                <Link href={backHref} className={secondaryButton}>
                  إلغاء
                </Link>
              ) : (
                <button type="button" onClick={goBack} className={secondaryButton}>
                  رجوع
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
