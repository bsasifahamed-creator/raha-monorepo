import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'

/**
 *
 * @param {Object} options
 * @param {Object} options.validation - Yup validation schema
 * @param {Object} options.defaultValues - Default values for form fields
 */

export const useAppForm = ({ validation, defaultValues, ...options } = {}) => {
  const {
    handleSubmit,
    register,
    formState: { errors, isDirty, isSubmitting },
    reset,
    control,
    getValues,
    setValue,
    setError,
    clearErrors,
    watch,
    trigger
  } = useForm({
    mode: 'onChange',
    reValidateMode: 'onChange',
    shouldFocusError: true,
    resolver: validation ? yupResolver(validation) : undefined,
    defaultValues,
    ...options
  })

  return {
    handleSubmit,
    register,
    errors,
    isDirty,
    isSubmitting,
    reset,
    control,
    getValues,
    setValue,
    setError,
    clearErrors,
    watch,
    trigger
  }
}
