import "./Stepper.scss";

type StepperProps = {
  steps: string[];
  currentStep: number;
};

export function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <div class="stepper">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isActive = stepNumber === currentStep;
        const isCompleted = stepNumber < currentStep;

        return (
          <div class="stepper__step" key={step}>
            <div class="stepper__indicator">
              <div
                class={`stepper__circle ${
                  isActive ? "stepper__circle--active" : ""
                } ${isCompleted ? "stepper__circle--completed" : ""}`}
              >
                {stepNumber}
              </div>
              <span
                class={`stepper__label ${
                  isActive ? "stepper__label--active" : ""
                }`}
              >
                {step}
              </span>
            </div>
            {index < steps.length - 1 && <div class="stepper__line" />}
          </div>
        );
      })}
    </div>
  );
}