import { WizardStepper as SharedWizardStepper } from "../../../../shared/components/wizard-stepper";
import { wizardSteps } from "../../utils/property-form";

type WizardStepperProps = {
  current: number;
  maxStep: number;
  onSelect: (index: number) => void;
};

/** The admin wizard's steps plugged into the shared stepper. */
export function WizardStepper(props: WizardStepperProps) {
  return <SharedWizardStepper steps={wizardSteps} {...props} />;
}
