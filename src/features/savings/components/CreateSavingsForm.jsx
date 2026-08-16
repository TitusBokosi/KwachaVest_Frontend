import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import { savingsSchema } from '../schemas/savingsSchemas';
import { useCreateSavings } from '../hooks/useCreateSavings';

export function CreateSavingsForm({ type }) {
  const navigate = useNavigate();

  const { register, handleSubmit, reset } = useForm({
    resolver: zodResolver(savingsSchema),
    defaultValues: {
      name: '',
      target: undefined,
      startDate: '',
      maturityDate: '',
      penaltyPercentage: undefined,
      withdrawalPolicy: '',
    },
  });

  const createSavings = useCreateSavings();

  const onSubmit = (formData) => {
    const payload = {
      ...formData,
    };

    // Remove fields that do not belong to the selected savings type
    if (type === 'TIME_BASED') {
      delete payload.target;
    } else {
      delete payload.maturityDate;
      delete payload.startDate;
    }

    createSavings.mutate(
      {
        type,
        data: payload,
      },
      {
        onSuccess: (response) => {
          console.log('Savings created:', response);

          reset();

          navigate('/dashboard/savings');
        },

        onError: (error) => {
          console.error(
            'Failed creating savings:',
            error.response?.data || error.message,
          );
        },
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label>Account Name</Label>

        <Input {...register('name')} placeholder="Emergency Fund" />
      </div>

      {type === 'TARGET_BASED' && (
        <div className="space-y-2">
          <Label>Target Amount</Label>

          <Input
            type="number"
            {...register('target', {
              valueAsNumber: true,
            })}
          />
        </div>
      )}

      {type === 'TIME_BASED' && (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Start Date</Label>

            <Input type="date" {...register('startDate')} />
          </div>

          <div className="space-y-2">
            <Label>Maturity Date</Label>

            <Input type="date" {...register('maturityDate')} />
          </div>
        </div>
      )}

      <div className="space-y-2">
        <Label>Penalty Percentage</Label>

        <Input
          type="number"
          {...register('penaltyPercentage', {
            valueAsNumber: true,
          })}
        />
      </div>

      <div className="space-y-2">
        <Label>Withdrawal Policy</Label>

        <Input {...register('withdrawalPolicy')} placeholder="FLEXIBLE" />
      </div>

      <Button
        type="submit"
        className="w-full"
        disabled={createSavings.isPending}
      >
        {createSavings.isPending ? 'Creating...' : 'Create Savings Account'}
      </Button>
    </form>
  );
}
