import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

export type WizardStep = { title: string; subtitle: string };

type WizardStepperProps = {
  steps: readonly WizardStep[];
  current: number;
  /** the furthest step the person has reached - steps up to it can be reopened */
  maxStep: number;
  onSelect: (index: number) => void;
};

export function WizardStepper({ steps, current, maxStep, onSelect }: WizardStepperProps) {
  return (
    <ol className="flex border-b border-gray-200">
      {steps.map(({ title, subtitle }, index) => {
        const isActive = index === current;
        const isDone = index < maxStep && !isActive;

        return (
          <li key={title} className="flex-1 border-s border-gray-100 first:border-s-0">
            <button
              type="button"
              disabled={index > maxStep}
              aria-current={isActive ? "step" : undefined}
              onClick={() => onSelect(index)}
              className={cn(
                "flex w-full items-center gap-4 border-b-[3px] px-5 py-5 text-start transition-colors disabled:cursor-default",
                isActive ? "border-[#E5482D]" : "border-transparent",
              )}
            >
              <span
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-full border-2 text-sm font-medium",
                  isDone && "border-[#E5482D] bg-[#E5482D] text-white",
                  isActive && "border-[#E5482D] text-[#E5482D]",
                  !isDone && !isActive && "border-gray-300 text-gray-500",
                )}
              >
                {isDone ? <Check size={18} /> : String(index + 1).padStart(2, "0")}
              </span>

              <span className="hidden min-w-0 sm:block">
                <span
                  className={cn(
                    "block truncate text-[11px] font-bold",
                    isActive ? "text-[#E5482D]" : isDone ? "text-brand-navy" : "text-gray-500",
                  )}
                >
                  {title}
                </span>
                <span className="block truncate text-xs text-gray-600">{subtitle}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
