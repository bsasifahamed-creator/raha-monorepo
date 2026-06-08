import { object, string, number, mixed, array } from 'yup'

export const partnerValidationSchema = object().shape({
  name: string()
    .trim()
    .required('Enter Name')
    .test('not-empty', 'Enter valid name', (value) => value?.trim() !== ''),

  contactName: string()
    .trim()
    .required('Enter Contact Person')
    .test(
      'not-empty',
      'Enter valid contact person',
      (value) => value?.trim() !== ''
    ),

  phoneNumber: string()
    .trim()
    .required('Enter phone number')
    .matches(/^[0-9]{9}$/, 'Phone number must be exactly 9 digits'),

  email: string().trim().required('Enter email').email('Enter a valid email'),

  longitude: number()
    .typeError('Enter valid longitude')
    .required('Enter Longitude'),

  latitude: number()
    .typeError('Enter valid latitude')
    .required('Enter Latitude'),

  address: string()
    .trim()
    .required('Enter address')
    .test('not-empty', 'Enter valid address', (value) => value?.trim() !== ''),

  categories: array()
    .of(string().required())
    .min(1, 'Select at least one category')
    .required('Select category'),

  planId: string().required('Select plan'),

  image: mixed().required('Select an Image.')
})
