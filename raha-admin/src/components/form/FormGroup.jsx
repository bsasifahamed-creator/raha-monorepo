import React from 'react'
import FormLabel from './FormLabel'
import FormField from './FormField'
import FormError from './FormError'
import { cn } from '@/utils/class-utils'

const FormGroup = ({
  fields = [],
  control,
  register = () => {},
  errors = {},
  setError,
  rules = {},
  className,
  renderBetween
}) => {
  const colSpans = {
    1: 'col-span-1',
    2: 'col-span-2',
    3: 'col-span-3',
    4: 'col-span-4',
    6: 'col-span-6'
  }
  return (
    <div className={cn('grid gap-4 md:grid-cols-2', className)}>
      {fields.map((field) => {
        if (!field.isHidden) {
          return (
            <React.Fragment key={field.name}>
              <div
                className={cn(
                  'flex flex-col gap-2',
                  field.colSpan && colSpans?.[field.colSpan],
                  field.className
                )}
              >
                <FormLabel
                  label={field.label}
                  className={field.labelClassName}
                />
                <FormField
                  setError={setError}
                  field={field}
                  register={register}
                  className={className}
                  control={control}
                  rules={rules?.[field.name]}
                />
                <FormError errors={errors} name={field.name} />
              </div>

              {field.name === 'category' && renderBetween && (
                <div className='col-span-2'>{renderBetween}</div>
              )}
            </React.Fragment>
          )
        }
      })}
    </div>
  )
}

export default FormGroup
