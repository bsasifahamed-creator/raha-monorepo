import { z } from 'zod'

export const otpValidationSchema = z.object({
  otp: z
    .string()
    .length(5, 'OTP must be 5 digits')
    .regex(/^[0-9]+$/, 'OTP must contain only digits')
})
