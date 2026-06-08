import React, { useMemo } from 'react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { SelectChevron } from '../../Icons'
import { cn } from '@/utils/class-utils'

const BaseDateField = ({
  dateRange = false,
  onChange = () => {},
  isClearable = true,
  className = '',
  maxDate = null,
  minDate = null,
  placeholder,
  calenderPosition,
  value,
  showChevronIon = true,
  ...otherProps
}) => {
  const datePickerProps = useMemo(() => {
    const props = {
      dateFormat: 'dd MMM yyyy',
      isClearable,
      minDate,
      popperPlacement: calenderPosition,
      maxDate,
      selectsRange: dateRange,
      placeholderText: placeholder,
      onChange,
      popperClassName: 'custom-datepicker-popper !z-40',
      className: cn(
        'outline-none w-full bg-transparent placeholder:text-xs text-xs placeholder:text-placeholder_text grow z-50',
        className
      ),
      ...otherProps
    }
    if (dateRange) {
      props.wrapperClassName = 'react-custom-datepicker grow'
      props.startDate = value?.[0]
      props.endDate = value?.[1]
    } else {
      props.selected = value
    }
    return props
  }, [isClearable, minDate, maxDate, className, onChange])

  return (
    <>
      <DatePicker {...datePickerProps} />
      {showChevronIon && (
        <SelectChevron
          height={12}
          width={12}
          className={'text-secondary_text shrink-0'}
        />
      )}
    </>
  )
}

export default BaseDateField
