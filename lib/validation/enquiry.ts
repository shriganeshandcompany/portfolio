import { z } from 'zod';

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, { message: 'Name must be at least 2 characters.' })
    .max(100, { message: 'Name must be under 100 characters.' }),
  companyName: z
    .string()
    .trim()
    .max(100, { message: 'Company name must be under 100 characters.' })
    .optional()
    .or(z.literal('')),
  workEmail: z
    .string()
    .trim()
    .email({ message: 'Please enter a valid email address.' }),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{10,15}$/, {
      message: 'Please enter a valid 10-digit mobile number.',
    }),
  industry: z.enum(['glass', 'upvc_aluminium', 'paper', 'other'], {
    message: 'Please select an industry sector.',
  }),
  serviceCategory: z.enum(
    ['skilled_manpower', 'semi_skilled_manpower', 'unskilled_labour', 'official_staff', 'contract_staffing'],
    {
      message: 'Please select the manpower service required.',
    }
  ),
  headcount: z.enum(['1-10', '11-50', '50+']).optional().or(z.literal('')),
  urgency: z.enum(['immediate', 'within_week', 'planned']).optional().or(z.literal('')),
  requirement: z
    .string()
    .trim()
    .min(10, { message: 'Please provide at least 10 characters detailing your staffing requirements.' })
    .max(2000, { message: 'Requirement description must be under 2000 characters.' }),
  contactPreference: z.enum(['phone', 'email', 'whatsapp']).optional().or(z.literal('')),
  consent: z.literal(true, {
    message: 'You must consent to be contacted regarding this enquiry.',
  }),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
