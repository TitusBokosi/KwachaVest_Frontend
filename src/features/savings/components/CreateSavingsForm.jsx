import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  Check,
  Loader2,
  Lock,
  Target,
  Unlock,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { useCreateSavings } from '../hooks/useCreateSavings';
import {
  SavingsCreationStepper,
  savingsCreationSteps,
} from './SavingsCreationStepper';

const initialFormState = {
  name: '',
  target: '',
  startDate: '',
  maturityDate: '',
  withdrawalPolicy: 'FLEXIBLE',
};

const TYPE_OPTIONS = [
  {
    value: 'TARGET_BASED',
    title: 'Target based',
    text: 'Save until you reach a specific goal amount.',
    icon: Target,
  },
  {
    value: 'TIME_BASED',
    title: 'Time based',
    text: 'Save over a fixed period and mature at a chosen date.',
    icon: CalendarClock,
  },
];

const POLICY_OPTIONS = [
  {
    value: 'FLEXIBLE',
    title: 'Flexible',
    text: 'You can withdraw early, with a 5% penalty deducted from the payout.',
    icon: Unlock,
  },
  {
    value: 'LOCKED',
    title: 'Locked',
    text: 'Withdrawals remain restricted until the target or maturity date is reached.',
    icon: Lock,
  },
];

const TARGET_SUGGESTIONS = [100000, 250000, 500000, 1000000, 5000000];

const formatDate = (value) =>
  value
    ? new Date(`${value}T00:00:00`).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : 'Not set';

const formatCompact = (amount) =>
  new Intl.NumberFormat('en-GB', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(amount);

/* ---------- small building blocks ---------- */

function ChoiceCard({ option, selected, onSelect }) {
  const Icon = option.icon;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={[
        'group relative flex flex-col gap-4 rounded-xl border p-5 text-left outline-none',
        'transition-all duration-200 focus-visible:ring-2 focus-visible:ring-ring/50',
        selected
          ? 'border-primary bg-primary/5 ring-1 ring-primary'
          : 'border-border bg-background hover:-translate-y-0.5 hover:border-primary/50',
      ].join(' ')}
    >
      <div className="flex items-start justify-between">
        <span
          className={[
            'flex h-11 w-11 items-center justify-center rounded-xl transition-colors',
            selected
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground group-hover:text-primary',
          ].join(' ')}
        >
          <Icon className="h-5 w-5" />
        </span>
        <span
          className={[
            'flex h-6 w-6 items-center justify-center rounded-full border transition-all',
            selected
              ? 'scale-100 border-primary bg-primary text-primary-foreground'
              : 'scale-90 border-muted-foreground/40 text-transparent',
          ].join(' ')}
        >
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
        </span>
      </div>

      <div className="space-y-1">
        <p className="text-base font-semibold">{option.title}</p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {option.text}
        </p>
      </div>
    </button>
  );
}

function FieldError({ message }) {
  if (!message) return null;
  return (
    <p className="text-sm text-destructive animate-in fade-in slide-in-from-top-1">
      {message}
    </p>
  );
}

/* ---------- main component ---------- */

export function CreateSavingsForm({ type: initialType = null }) {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const createSavings = useCreateSavings();

  const requestedStep = (() => {
    const currentStepKey = searchParams.get('step');
    const currentStepIndex = savingsCreationSteps.findIndex(
      ({ key }) => key === currentStepKey,
    );

    return currentStepIndex === -1 ? 1 : currentStepIndex + 1;
  })();

  const [furthestStep, setFurthestStep] = useState(1);
  const step = Math.min(requestedStep, furthestStep);
  const [selectedType, setSelectedType] = useState(
    initialType || 'TARGET_BASED',
  );
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const allowedStepKey = savingsCreationSteps[step - 1].key;
    if (searchParams.get('step') !== allowedStepKey) {
      setSearchParams({ step: allowedStepKey }, { replace: true });
    }
  }, [searchParams, setSearchParams, step]);

  const accountTypeLabel =
    selectedType === 'TIME_BASED'
      ? 'Time-based account'
      : 'Target-based account';

  const canShowTargetFields = selectedType === 'TARGET_BASED';
  const canShowTimeFields = selectedType === 'TIME_BASED';

  const currentSection = savingsCreationSteps[step - 1];

  const summary = useMemo(
    () => ({
      formattedStartDate: formatDate(formData.startDate),
      formattedMaturityDate: formatDate(formData.maturityDate),
      formattedTarget: formData.target
        ? `MWK ${Number(formData.target).toLocaleString()}`
        : 'Not set',
      accessMode:
        formData.withdrawalPolicy === 'LOCKED' ? 'Locked' : 'Flexible',
    }),
    [formData],
  );

  const daysBetween = useMemo(() => {
    if (!formData.startDate || !formData.maturityDate) return null;
    const diff =
      (new Date(formData.maturityDate) - new Date(formData.startDate)) /
      (1000 * 60 * 60 * 24);
    return diff > 0 ? Math.round(diff) : null;
  }, [formData.startDate, formData.maturityDate]);

  const updateField = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    if (step < furthestStep) {
      setFurthestStep(step);
    }
  };

  const validateStep = () => {
    const nextErrors = {};

    if (step === 1 && !selectedType) {
      nextErrors.type = 'Please select an account type.';
    }

    if (step === 2) {
      if (!formData.name.trim()) {
        nextErrors.name = 'Account name is required.';
      }

      if (canShowTargetFields) {
        if (!formData.target || Number(formData.target) <= 0) {
          nextErrors.target = 'Target amount must be greater than 0.';
        }
      }

      if (canShowTimeFields) {
        if (!formData.startDate) {
          nextErrors.startDate = 'Start date is required.';
        }

        if (!formData.maturityDate) {
          nextErrors.maturityDate = 'Maturity date is required.';
        }

        if (
          formData.startDate &&
          formData.maturityDate &&
          new Date(formData.maturityDate) <= new Date(formData.startDate)
        ) {
          nextErrors.maturityDate =
            'Maturity date must be after the start date.';
        }
      }
    }

    if (step === 3 && !formData.withdrawalPolicy) {
      nextErrors.withdrawalPolicy = 'Select flexible or locked access.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const updateStep = (nextStep) => {
    const boundedStep = Math.min(
      Math.max(nextStep, 1),
      savingsCreationSteps.length,
    );
    setSearchParams(
      { step: savingsCreationSteps[boundedStep - 1].key },
      { replace: false },
    );
  };

  const goToNextStep = () => {
    if (!validateStep()) {
      return;
    }

    const nextStep = step + 1;
    setFurthestStep((current) => Math.max(current, nextStep));
    updateStep(nextStep);
  };

  const goToPreviousStep = () => {
    updateStep(step - 1);
  };

  const handleCreateAccount = () => {
    if (createSavings.isPending) {
      return;
    }

    if (!validateStep()) {
      return;
    }

    const payload =
      selectedType === 'TIME_BASED'
        ? {
            name: formData.name.trim(),
            withdrawalPolicy: formData.withdrawalPolicy,
            startDate: formData.startDate,
            maturityDate: formData.maturityDate,
          }
        : {
            name: formData.name.trim(),
            withdrawalPolicy: formData.withdrawalPolicy,
            target: Number(formData.target),
          };

    createSavings.mutate(
      {
        type: selectedType,
        data: payload,
      },
      {
        onSuccess: () => {
          navigate('/dashboard/savings');
        },
      },
    );
  };

  const isFinalStep = step === savingsCreationSteps.length;
  const progressPercent = (step / savingsCreationSteps.length) * 100;

  return (
    <div className="grid w-full min-w-0 gap-4 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-6">
      <SavingsCreationStepper
        currentStep={step}
        furthestStep={furthestStep}
        onStepSelect={updateStep}
      />

      <div className="order-2 min-w-0 overflow-hidden xl:order-1">
        <CardHeader className="gap-1 px-5 pb-4 pt-6 sm:px-7">
          <p className="text-sm font-medium text-primary">
            Step {step} of {savingsCreationSteps.length}
          </p>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {currentSection.title}
          </h2>
          <p className="text-sm text-muted-foreground">
            {currentSection.description}
          </p>
        </CardHeader>

        <CardContent className="min-w-0 space-y-6 p-5 pt-2 sm:p-7 sm:pt-2 ">
          {/* keyed so each step animates in as a response to Next/Back */}
          <div
            key={step}
            className="animate-in fade-in slide-in-from-right-4 duration-300 motion-reduce:animate-none"
          >
            {step === 1 && (
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  {TYPE_OPTIONS.map((option) => (
                    <ChoiceCard
                      key={option.value}
                      option={option}
                      selected={selectedType === option.value}
                      onSelect={() => setSelectedType(option.value)}
                    />
                  ))}
                </div>
                <FieldError message={errors.type} />
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name">Account name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(event) =>
                      updateField('name', event.target.value)
                    }
                    placeholder="Emergency Fund"
                    className="h-11"
                  />
                  <FieldError message={errors.name} />
                </div>

                {canShowTargetFields && (
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label htmlFor="target">Target amount</Label>
                      <div className="relative">
                        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground">
                          MWK
                        </span>
                        <Input
                          id="target"
                          type="number"
                          min="1"
                          value={formData.target}
                          onChange={(event) =>
                            updateField('target', event.target.value)
                          }
                          placeholder="500000"
                          className="h-11 pl-14 text-base tabular-nums"
                        />
                      </div>
                      <FieldError message={errors.target} />
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {TARGET_SUGGESTIONS.map((amount) => {
                        const active = Number(formData.target) === amount;
                        return (
                          <button
                            key={amount}
                            type="button"
                            onClick={() =>
                              updateField('target', String(amount))
                            }
                            className={[
                              'rounded-full border px-3 py-1 text-sm tabular-nums outline-none transition-colors',
                              'focus-visible:ring-2 focus-visible:ring-ring/50',
                              active
                                ? 'border-primary bg-primary text-primary-foreground'
                                : 'border-border hover:border-primary/60 hover:bg-primary/5',
                            ].join(' ')}
                          >
                            {formatCompact(amount)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {canShowTimeFields && (
                  <div className="space-y-3">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="startDate">Start date</Label>
                        <Input
                          id="startDate"
                          type="date"
                          value={formData.startDate}
                          onChange={(event) =>
                            updateField('startDate', event.target.value)
                          }
                          className="h-11"
                        />
                        <FieldError message={errors.startDate} />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="maturityDate">Maturity date</Label>
                        <Input
                          id="maturityDate"
                          type="date"
                          value={formData.maturityDate}
                          onChange={(event) =>
                            updateField('maturityDate', event.target.value)
                          }
                          className="h-11"
                        />
                        <FieldError message={errors.maturityDate} />
                      </div>
                    </div>

                    {daysBetween && (
                      <p className="text-sm text-muted-foreground animate-in fade-in">
                        You&apos;ll be saving for{' '}
                        <span className="font-medium text-foreground">
                          {daysBetween} days
                        </span>
                        .
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  {POLICY_OPTIONS.map((option) => (
                    <ChoiceCard
                      key={option.value}
                      option={option}
                      selected={formData.withdrawalPolicy === option.value}
                      onSelect={() =>
                        updateField('withdrawalPolicy', option.value)
                      }
                    />
                  ))}
                </div>
                <FieldError message={errors.withdrawalPolicy} />
              </div>
            )}

            {step === 4 && (
              <div className="min-w-0 overflow-hidden rounded-xl border">
                <dl className="divide-y">
                  {[
                    ['Account type', accountTypeLabel],
                    ['Account name', formData.name || 'Not set'],
                    ...(canShowTargetFields
                      ? [['Target', summary.formattedTarget]]
                      : []),
                    ...(canShowTimeFields
                      ? [
                          ['Start date', summary.formattedStartDate],
                          ['Maturity date', summary.formattedMaturityDate],
                        ]
                      : []),
                    ['Access mode', summary.accessMode],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="grid grid-cols-2 gap-3 px-4 py-3.5 even:bg-muted/30"
                    >
                      <dt className="text-sm text-muted-foreground">{label}</dt>
                      <dd className="wrap-break-word text-right text-sm font-medium tabular-nums">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>

          {createSavings.isError && (
            <p
              role="alert"
              className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive"
            >
              Unable to create your savings account. Please try again.
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={
                step === 1
                  ? () => navigate('/dashboard/savings')
                  : goToPreviousStep
              }
              className="w-full sm:min-w-30 sm:w-auto"
            >
              {step > 1 && <ArrowLeft className="h-4 w-4" />}
              {step === 1 ? 'Cancel' : 'Back'}
            </Button>

            {isFinalStep ? (
              <Button
                type="button"
                onClick={handleCreateAccount}
                className="w-full sm:min-w-42.5 sm:w-auto"
                disabled={createSavings.isPending}
              >
                {createSavings.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Check className="h-4 w-4" />
                    Create account
                  </>
                )}
              </Button>
            ) : (
              <Button
                type="button"
                onClick={goToNextStep}
                className="w-full sm:min-w-30 sm:w-auto"
              >
                Next
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </div>
    </div>
  );
}
