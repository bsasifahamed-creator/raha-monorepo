import { z } from 'zod'

export const partnerRequestValidationSchema = z.object({
  name: z.string().min(1, 'Facility Name is required'),
  phoneNumber: z
    .string()
    .length(10, 'Phone number must be 10 digits')
    .regex(/^\d+$/, 'Phone number must contain only digits'),
  address: z.string().min(1, 'Address is required'),
  email: z.email('Invalid email address').nonempty('Email is required'),
  contactName: z.string().min(1, 'Contact Name is required')
})
