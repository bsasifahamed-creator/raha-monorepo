import { z } from 'zod'

export const contactValidationSchema = z.object({
  firstName: z.string().min(1, 'First Name is required'),
  lastName: z.string().min(1, 'Last Name is required'),
  email: z.email('Invalid email address').nonempty('Email is required'),
  phoneNumber: z
    .string()
    .length(10, 'Phone number must be 10 digits')
    .regex(/^\d+$/, 'Phone number must contain only digits'),
  message: z.string().min(1, 'Message is required')
})
