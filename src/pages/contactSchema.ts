import { z } from 'zod';
import type { Messages } from '../i18n/locales/fr.ts';

export const projectTypes = ['villa', 'apartment', 'interior', 'riad', 'visualization', 'supervision', 'other'] as const;

/** Error messages are translation keys, so they follow the current language. */
const error = (key: keyof Messages['errors']) => key;

/** Accepts "12 500" or "12500,5". */
export const toNumber = (value: string) => Number(value.replace(/\s/g, '').replace(',', '.'));

const positiveNumber = z
  .string()
  .trim()
  .min(1, error('required'))
  .refine((value) => Number.isFinite(toNumber(value)) && toNumber(value) > 0, error('number'));

export const contactSchema = z.object({
  name: z.string().trim().min(2, error('name')).max(100, error('tooLong')),
  email: z.string().trim().min(1, error('required')).pipe(z.email(error('email'))),
  phone: z.string().trim().refine((value) => value === '' || /^\+?[\d\s().-]{8,20}$/.test(value), error('phone')),
  projectType: z.enum(projectTypes, error('required')),
  surface: positiveNumber,
  budget: positiveNumber,
  message: z.string().trim().min(20, error('message')).max(2000, error('tooLong')),
});

export type ContactValues = z.infer<typeof contactSchema>;
