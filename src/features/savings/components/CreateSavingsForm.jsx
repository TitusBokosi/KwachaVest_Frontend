import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { useCreateSavings } from '../hooks/useCreateSavings';

const stepLabels = [
  'Account type',
  'Account details',
  'Access mode',
  'Confirm',
];

const initialFormState = {
  name: '',
  target: '',
  startDate: '',
  maturityDate: '',
  withdrawalPolicy: 'FLEXIBLE',
};

export function CreateSavingsForm({ type: initialType = null }) {
  const navigate = useNavigate();
  const createSavings = useCreateSavings();

  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState(
    initialType || 'TARGET_BASED',
  );
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});

  const accountTypeLabel =
    selectedType === 'TIME_BASED'
      ? 'Time-based account'
      : 'Target-based account';

  const canShowTargetFields = selectedType === 'TARGET_BASED';
  const canShowTimeFields = selectedType === 'TIME_BASED';

  const summary = useMemo(() => {
    const formattedStartDate = formData.startDate
      ? new Date(`${formData.startDate}T00:00:00`).toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })
      : 'Not set';

    const formattedMaturityDate = formData.maturityDate
      ? new Date(`${formData.maturityDate}T00:00:00`).toLocaleDateString(
          'en-GB',
          {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          },
        )
      : 'Not set';

    return {
      formattedStartDate,
      formattedMaturityDate,
      formattedTarget: formData.target
        ? `MWK ${Number(formData.target).toLocaleString()}`
        : 'Not set',
      accessMode:
        formData.withdrawalPolicy === 'LOCKED' ? 'Locked' : 'Flexible',
    };
  }, [formData]);

  const updateField = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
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

  const goToNextStep = () => {
    if (!validateStep()) {
      return;
    }

    setStep((current) => Math.min(current + 1, 4));
  };

  const goToPreviousStep = () => {
    setStep((current) => Math.max(current - 1, 1));
  };

  const handleCreateAccount = () => {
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

  const isFinalStep = step === 4;

  return (
    <Card className="max-w-2xl border-border/60 shadow-sm">
      <CardHeader className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-2xl">Create a savings account</CardTitle>
            <CardDescription>
              Set up a new account in a few quick steps.
            </CardDescription>
          </div>

          <div className="rounded-full border bg-muted px-2 w-fit py-1 text-xs font-medium text-muted-foreground">
            Step {step} of {stepLabels.length}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 text-xs">
          {stepLabels.map((label, index) => {
            const stepNumber = index + 1;
            const isActive = step === stepNumber;
            const isComplete = step > stepNumber;

            return (
              <div
                key={label}
                className={[
                  'rounded-md border px-2 py-2 text-center transition-colors',
                  isActive && 'border-primary bg-primary/10 text-primary',
                  isComplete &&
                    'border-emerald-500/40 bg-emerald-500/10 text-emerald-700',
                  !isActive &&
                    !isComplete &&
                    'border-border bg-background text-muted-foreground',
                ].join(' ')}
              >
                {label}
              </div>
            );
          })}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold">
                Choose your account type
              </h3>
              <p className="text-sm text-muted-foreground">
                Pick the structure that fits how you want to save.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {['TARGET_BASED', 'TIME_BASED'].map((type) => {
                const isSelected = selectedType === type;

                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={[
                      'rounded-xl border p-4 text-left transition-all',
                      isSelected
                        ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                        : 'border-border bg-background hover:border-primary/40',
                    ].join(' ')}
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-base font-semibold">
                        {type === 'TARGET_BASED'
                          ? 'Target based'
                          : 'Time based'}
                      </span>
                      <span
                        className={[
                          'inline-flex h-4 w-4 rounded-full border',
                          isSelected
                            ? 'border-primary bg-primary'
                            : 'border-muted-foreground',
                        ].join(' ')}
                      />
                    </div>

                    <p className="text-sm text-muted-foreground">
                      {type === 'TARGET_BASED'
                        ? 'Save until you reach a specific goal amount.'
                        : 'Save over a fixed period and mature at a chosen date.'}
                    </p>
                  </button>
                );
              })}
            </div>

            {errors.type && (
              <p className="text-sm text-destructive">{errors.type}</p>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold">
                Add {accountTypeLabel.toLowerCase()} details
              </h3>
              <p className="text-sm text-muted-foreground">
                Fill in the information needed for this account.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Account name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(event) => updateField('name', event.target.value)}
                placeholder="Emergency Fund"
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name}</p>
              )}
            </div>

            {canShowTargetFields && (
              <div className="space-y-2">
                <Label htmlFor="target">Target amount</Label>
                <Input
                  id="target"
                  type="number"
                  min="1"
                  value={formData.target}
                  onChange={(event) =>
                    updateField('target', event.target.value)
                  }
                  placeholder="500000"
                />
                {errors.target && (
                  <p className="text-sm text-destructive">{errors.target}</p>
                )}
              </div>
            )}

            {canShowTimeFields && (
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
                  />
                  {errors.startDate && (
                    <p className="text-sm text-destructive">
                      {errors.startDate}
                    </p>
                  )}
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
                  />
                  {errors.maturityDate && (
                    <p className="text-sm text-destructive">
                      {errors.maturityDate}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold">Choose access mode</h3>
              <p className="text-sm text-muted-foreground">
                Decide whether this account can be accessed flexibly or must
                stay locked until maturity.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {['FLEXIBLE', 'LOCKED'].map((policy) => {
                const isSelected = formData.withdrawalPolicy === policy;

                return (
                  <button
                    key={policy}
                    type="button"
                    onClick={() => updateField('withdrawalPolicy', policy)}
                    className={[
                      'rounded-xl border p-4 text-left transition-all',
                      isSelected
                        ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                        : 'border-border bg-background hover:border-primary/40',
                    ].join(' ')}
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-base font-semibold">
                        {policy === 'FLEXIBLE' ? 'Flexible' : 'Locked'}
                      </span>
                      <span
                        className={[
                          'inline-flex h-4 w-4 rounded-full border',
                          isSelected
                            ? 'border-primary bg-primary'
                            : 'border-muted-foreground',
                        ].join(' ')}
                      />
                    </div>

                    <p className="text-sm text-muted-foreground">
                      {policy === 'FLEXIBLE'
                        ? 'You shall be charged with 15% everytime you make a withdraw before maturity'
                        : 'Withdrawals remain restricted until the target or maturity date is reached.'}
                    </p>
                  </button>
                );
              })}
            </div>

            {errors.withdrawalPolicy && (
              <p className="text-sm text-destructive">
                {errors.withdrawalPolicy}
              </p>
            )}
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold">Review and confirm</h3>
              <p className="text-sm text-muted-foreground">
                Please confirm the details before creating your account.
              </p>
            </div>

            <div className="rounded-xl border bg-muted/30 p-4">
              <dl className="space-y-4">
                <div className="flex justify-between gap-4">
                  <dt className="text-sm text-muted-foreground">
                    Account type
                  </dt>
                  <dd className="text-sm font-medium">{accountTypeLabel}</dd>
                </div>

                <div className="flex justify-between gap-4">
                  <dt className="text-sm text-muted-foreground">
                    Account name
                  </dt>
                  <dd className="text-sm font-medium">
                    {formData.name || 'Not set'}
                  </dd>
                </div>

                {canShowTargetFields && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-sm text-muted-foreground">Target</dt>
                    <dd className="text-sm font-medium">
                      {summary.formattedTarget}
                    </dd>
                  </div>
                )}

                {canShowTimeFields && (
                  <>
                    <div className="flex justify-between gap-4">
                      <dt className="text-sm text-muted-foreground">
                        Start date
                      </dt>
                      <dd className="text-sm font-medium">
                        {summary.formattedStartDate}
                      </dd>
                    </div>

                    <div className="flex justify-between gap-4">
                      <dt className="text-sm text-muted-foreground">
                        Maturity date
                      </dt>
                      <dd className="text-sm font-medium">
                        {summary.formattedMaturityDate}
                      </dd>
                    </div>
                  </>
                )}

                <div className="flex justify-between gap-4">
                  <dt className="text-sm text-muted-foreground">Access mode</dt>
                  <dd className="text-sm font-medium">{summary.accessMode}</dd>
                </div>
              </dl>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 border-t pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={
              step === 1
                ? () => navigate('/dashboard/savings')
                : goToPreviousStep
            }
            className="min-w-[120px]"
          >
            {step === 1 ? 'Cancel' : 'Back'}
          </Button>

          {isFinalStep ? (
            <Button
              type="button"
              onClick={handleCreateAccount}
              className="min-w-[170px]"
              disabled={createSavings.isPending}
            >
              {createSavings.isPending ? 'Creating...' : 'Create account'}
            </Button>
          ) : (
            <Button
              type="button"
              onClick={goToNextStep}
              className="min-w-[120px]"
            >
              Next
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
