import { z } from 'zod';

export const loginSchema = z.object({
  identifier: z.string().min(1, 'Email or phone is required'),

  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),

  lastName: z.string().min(2, 'Last name is required'),

  email: z.string().email('Invalid email'),

  phoneNumber: z.string().min(9, 'Invalid phone number'),

  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const forgotPasswordSchema = z.object({
  identifier: z.string().min(1, 'Email or phone is required'),
});

export const resetPasswordSchema = z
  .object({
    identifier: z.string(),

    otp: z.string().min(4, 'Invalid OTP'),

    newPassword: z.string().min(6),

    confirmNewPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: 'Passwords do not match',
    path: ['confirmNewPassword'],
  });
