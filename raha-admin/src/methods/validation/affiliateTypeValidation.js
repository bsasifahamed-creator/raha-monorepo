import { object, string, mixed } from 'yup'

export const affiliateTypeValidationSchema = object().shape({
  name: string().required('Enter Affiliate Type'),
})
