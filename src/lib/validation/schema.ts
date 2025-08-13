import { z } from 'zod';

export const iranMobileSchema = z.object({
  phone: z
    .string()
    .trim()
    .regex(/^09\d{9}$/, 'شماره موبایل نامعتبر است (الزاماً 11 رقم و آغاز با 09)')
});

export type IranMobileForm = z.infer<typeof iranMobileSchema>; 