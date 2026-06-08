import { object, string, mixed } from 'yup'

export const categoryValidationSchema = object().shape({
  category: string()
    .required('Enter category.')
    .test('not-empty', 'Enter valid label', (value) => {
      return value?.trim() !== ''
    }),

  planId: string().required('Select plan'),

  image: mixed().required('Select an Image.')
})
