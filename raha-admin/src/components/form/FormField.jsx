import { Controller } from 'react-hook-form'

import FileInput from '../inputs/FileInput'
import DateField from '../inputs/DateField'
import InputField from '../inputs/InputField'
import SelectField from '../inputs/SelectField'
import TextAreaField from '../inputs/TextAreaField'
import PasswordInput from '../inputs/PasswordInput'
import { FORM_FIELD_TYPES } from '@/constants/form/formFieldTypes'

const FormField = ({
  field: {
    isHidden = false,
    name,
    type,
    placeholder,
    labelClassname,
    label,
    disabled,
    value,
    isClearable,
    isCreatable,
    isLoading,
    onFieldChange = () => {},
    ...otherAttributes
  },
  register = () => {},
  control,
  setError = () => {},
  rules = {}
}) => {
  if (isHidden) {
    return null
  }
  return type === FORM_FIELD_TYPES.TEXT ? (
    <InputField
      name={name}
      type={type}
      isDisabled={disabled}
      value={value}
      registerFn={register(name, {
        ...rules,
        onChange: onFieldChange
          ? (e) => onFieldChange(e.target?.value, e)
          : undefined
      })}
      placeholder={placeholder}
      {...otherAttributes}
    />
  ) : type === FORM_FIELD_TYPES.CUSTOM ? (
    otherAttributes?.noContainer ? (
      otherAttributes.customComponent({
        name,
        type,
        placeholder,
        disabled,
        rules,
        value,
        register,
        ...otherAttributes,
        control
      })
    ) : (
      <Controller
        name={name}
        control={control}
        rules={rules}
        disabled={disabled}
        render={({ field }) =>
          otherAttributes.customComponent({
            ...field,
            name,
            type,
            placeholder,
            disabled,
            control,
            ...otherAttributes
          })
        }
      />
    )
  ) : type === FORM_FIELD_TYPES.PASSWORD ? (
    <PasswordInput
      name={name}
      isDisabled={disabled}
      registerFn={register(name, rules)}
      placeholder={placeholder}
      {...otherAttributes}
    />
  ) : type === FORM_FIELD_TYPES.SELECT ? (
    <Controller
      name={name}
      control={control}
      disabled={disabled}
      rules={rules}
      render={({ field: controllerField }) => (
        <SelectField
          isLoading={isLoading}
          name={name}
          placeholder={placeholder}
          options={otherAttributes?.options || []}
          isCreatable={isCreatable}
          isClearable={isClearable}
          {...otherAttributes}
          {...controllerField}
          onChange={(value) => {
            controllerField.onChange(value) //value?.
            onFieldChange(value)
          }}
        />
      )}
    />
  ) : type === FORM_FIELD_TYPES.IMAGE ? (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field }) => (
        <FileInput
          {...otherAttributes}
          setError={(message) =>
            setError(name, { type: 'invalid-type', message })
          }
          name={name}
          placeholder={placeholder}
          onChange={field.onChange}
          value={field.value}
        />
      )}
    />
  ) : type === FORM_FIELD_TYPES.FILE ? (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field }) => (
        <FileInput
          imageUpload={false}
          {...otherAttributes}
          setError={(message) =>
            setError(name, { type: 'invalid-type', message })
          }
          name={name}
          placeholder={placeholder}
          onChange={field.onChange}
          value={field.value}
        />
      )}
    />
  ) : type === FORM_FIELD_TYPES.TEXTAREA ? (
    <TextAreaField
      name={name}
      type={type}
      registerFn={register(name, rules)}
      placeholder={placeholder}
      {...otherAttributes}
    />
  ) : type === FORM_FIELD_TYPES.DATE ? (
    <Controller
      name={name}
      control={control}
      disabled={disabled}
      rules={rules}
      render={({ field: controllerField }) => (
        <DateField
          disabled={disabled}
          name={name}
          placeholder={placeholder}
          {...otherAttributes}
          {...controllerField}
          onChange={(e) => {
            controllerField.onChange(e)
            onFieldChange?.(e)
          }}
        />
      )}
    />
  ) : (
    <InputField
      name={name}
      type={type}
      isDisabled={disabled}
      placeholder={placeholder}
      registerFn={register(name, {
        ...rules,
        onChange: onFieldChange
          ? (e) => onFieldChange(e.target?.value, e)
          : undefined
      })}
      {...otherAttributes}
    />
  )
}

export default FormField
