import { object, string, number, date } from 'yup'

export const loginValidationSchema = object().shape({
  email: string()
    .required('Email is required')
    .email('Email is invalid')
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      'Invalid email format'
    ),

  password: string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters')
})
