import { z } from 'zod'

export const affiliateValidationSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  phoneNumber: z
    .string()
    .length(10, 'Phone number must be 10 digits')
    .regex(/^\d+$/, 'Phone number must contain only digits'),
  location: z.string().min(1, 'Location is required'),
  tlNumber: z.string().min(1, 'TL number is required'),
  affiliateType: z.string().min(1, 'Affiliate type is required')
})
