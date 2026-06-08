import { z } from 'zod'

export const memberDetailsSchema = z.object({
  fullName: z.string().min(2, 'Full Name is required'),
  email: z.email('Invalid email address').nonempty('Email is required'),
  phoneNumber: z
    .string()
    .nonempty('Phone number is required')
    .length(10, 'Phone number must be 10 digits')
    .regex(/^\d+$/, 'Phone number must contain only digits'),
  dateOfBirth: z.custom((val) => val instanceof Date, {
    message: 'Date of Birth is required'
  }),
  emiratesId: z.string().optional(),
  termsAccepted: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the Terms and Privacy Policy.'
  })
})
