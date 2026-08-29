import { z } from 'zod';

const commonFields = {
  name: z.string().min(3, 'Name must be at least 3 characters'),

  withdrawalPolicy: z.string().min(1, 'Withdrawal policy is required'),

  penaltyPercentage: z
    .number()
    .min(0, 'Penalty cannot be negative')
    .max(100, 'Penalty cannot exceed 100')
    .optional(),
};

export const targetBasedSavingsSchema = z.object({
  ...commonFields,

  target: z.number().positive('Target must be greater than 0'),
});

export const timeBasedSavingsSchema = z.object({
  ...commonFields,

  startDate: z.string().min(1, 'Start date is required'),

  maturityDate: z.string().min(1, 'Maturity date is required'),
});
