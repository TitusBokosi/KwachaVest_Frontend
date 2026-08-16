import { z } from 'zod';

export const savingsSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),

  withdrawalPolicy: z.string().min(1, 'Withdrawal policy is required'),

  penaltyPercentage: z.number().min(0).max(100).optional(),

  target: z.number().optional(),

  startDate: z.string().optional(),

  maturityDate: z.string().optional(),
});
