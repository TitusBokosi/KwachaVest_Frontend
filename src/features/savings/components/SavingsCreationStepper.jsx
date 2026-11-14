import { Check } from 'lucide-react';

export const savingsCreationSteps = [
  {
    key: 'account-type',
    label: 'Account type',
    title: 'Choose your account type',
    description: 'Pick the structure that fits how you want to save.',
    stepDescription: 'Choose a savings structure.',
  },
  {
    key: 'account-details',
    label: 'Account details',
    title: 'Add account details',
    description: 'Fill in the information needed for this account.',
    stepDescription: 'Name your account and set its goal or dates.',
  },
  {
    key: 'access-mode',
    label: 'Access mode',
    title: 'Choose access mode',
    description:
      'Decide whether this account can be accessed flexibly or must stay locked until maturity.',
    stepDescription: 'Set when you can access your savings.',
  },
  {
    key: 'review',
    label: 'Review',
    title: 'Review and confirm',
    description: 'Please confirm the details before creating your account.',
    stepDescription: 'Check the details before creating your account.',
  },
];

export function SavingsCreationStepper({
  currentStep,
  furthestStep,
  onStepSelect,
}) {
  const progress = (currentStep / savingsCreationSteps.length) * 100;
  const activeStep = savingsCreationSteps[currentStep - 1];

  return (
    <>
      <section
        aria-label="Account creation progress"
        className="rounded-lg border bg-card p-4 lg:hidden"
      >
        <div className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
            {currentStep}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-muted-foreground">
              Step {currentStep} of {savingsCreationSteps.length}
            </p>
            <p className="truncate text-sm font-semibold">{activeStep.label}</p>
          </div>
          <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
            {Math.round(progress)}%
          </span>
        </div>
        <div
          className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-label="Account creation progress"
          aria-valuemin={0}
          aria-valuemax={savingsCreationSteps.length}
          aria-valuenow={currentStep}
        >
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </section>

      <aside className="sticky top-6 hidden self-start rounded-lg border bg-card p-4 lg:block">
        <h2 className="text-sm font-semibold">Create a savings account</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          A few details to get your savings started.
        </p>
        <ol className="relative mt-5 space-y-2 before:absolute before:bottom-5 before:left-4 before:top-5 before:w-px before:bg-border">
          {savingsCreationSteps.map((step, index) => {
            const stepNumber = index + 1;
            const isActive = currentStep === stepNumber;
            const isComplete = stepNumber < furthestStep;
            const canVisit = stepNumber <= furthestStep;

            return (
              <li key={step.key} className="relative">
                <button
                  type="button"
                  disabled={!canVisit}
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => onStepSelect(stepNumber)}
                  className={[
                    'flex min-h-16 w-full items-start gap-3 rounded-lg border p-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed',
                    isActive
                      ? 'border-primary/40 bg-primary/5'
                      : 'border-transparent hover:bg-muted/70 disabled:hover:bg-transparent',
                    !canVisit && 'opacity-65',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <span
                    className={[
                      'relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold',
                      isActive || isComplete
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border bg-background text-muted-foreground',
                    ].join(' ')}
                  >
                    {isComplete ? (
                      <Check aria-hidden="true" size={15} />
                    ) : (
                      stepNumber
                    )}
                  </span>
                  <span className="min-w-0 pt-0.5">
                    <span
                      className={[
                        'block text-sm font-medium',
                        !isActive && !isComplete && 'text-muted-foreground',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                    >
                      {step.label}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                      {step.stepDescription}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </aside>
    </>
  );
}
