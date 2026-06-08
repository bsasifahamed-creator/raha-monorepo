import { useState } from 'react'

import InputField from './InputField'
import { FORM_FIELD_TYPES } from '@/constants/form/formFieldTypes'

import { EyeHidden, EyeIcon } from '../Icons'

const PasswordInput = ({
  registerFn = () => {},
  name,
  disabled,
  placeholder,
  ...otherAttributes
}) => {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <InputField
      name={name}
      type={showPassword ? FORM_FIELD_TYPES.TEXT : FORM_FIELD_TYPES.PASSWORD}
      appendIcon={showPassword ? EyeHidden : EyeIcon}
      onAppendIconClick={() => setShowPassword(!showPassword)}
      isDisabled={disabled}
      registerFn={registerFn}
      placeholder={placeholder}
      iconClassName={'text-primary'}
      {...otherAttributes}
    />
  )
}

export default PasswordInput
