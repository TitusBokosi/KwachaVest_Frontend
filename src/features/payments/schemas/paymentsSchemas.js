import { z } from 'zod';

export const depositSchema = z.object({
  amount: z
    .coerce
    .number()
    .positive('Amount must be greater than 0'),
  provider: z.enum(['TNM', 'AIRTEL'], {
    errorMap: () => ({ message: 'Please select a provider' }),
  }),
  phoneNumber: z
    .string()
    .regex(/^\+?[0-9]{9,15}$/, 'Phone number must be 9–15 digits, optional +'),
});

export const withdrawalSchema = z.object({
  amount: z
    .coerce
    .number()
    .positive('Amount must be greater than 0'),
  provider: z.enum(['TNM', 'AIRTEL'], {
    errorMap: () => ({ message: 'Please select a provider' }),
  }),
  phoneNumber: z
    .string()
    .regex(/^\+?[0-9]{9,15}$/, 'Phone number must be 9–15 digits, optional +'),
});
