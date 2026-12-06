import { z } from 'zod';

export const candidateSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, { message: 'Name must be at least 2 characters.' })
    .max(100, { message: 'Name must be under 100 characters.' }),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{10,15}$/, {
      message: 'Please enter a valid 10-digit mobile number.',
    }),
  email: z
    .string()
    .trim()
    .email({ message: 'Please enter a valid email address.' })
    .optional()
    .or(z.literal('')),
  city: z
    .string()
    .trim()
    .min(2, { message: 'Please enter your current city or district.' })
    .max(100, { message: 'City name must be under 100 characters.' }),
  preferredIndustry: z.enum(['glass', 'upvc_aluminium', 'paper', 'other'], {
    message: 'Please select a preferred industry.',
  }),
  roleCategory: z.enum(['skilled', 'semi_skilled', 'unskilled', 'office'], {
    message: 'Please select a job role category.',
  }),
  experience: z.enum(['fresher', '1-2', '3-5', '5+'], {
    message: 'Please select your total experience level.',
  }),
  qualification: z.enum(['school', '12th', 'iti_diploma', 'graduate_above']).optional().or(z.literal('')),
  preferredLocation: z.string().trim().max(100).optional().or(z.literal('')),
  consent: z.literal(true, {
    message: 'You must consent to store your profile and be contacted for job opportunities.',
  }),
});

export type CandidateInput = z.infer<typeof candidateSchema>;
