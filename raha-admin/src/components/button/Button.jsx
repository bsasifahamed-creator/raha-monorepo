'use client'

import Link from 'next/link'
import { cn } from '@/utils/class-utils'
import ButtonLoader from '../loaders/ButtonLoader'

import { LocationIcon } from '../Icons'
import ButtonStyles from '@/styles/buttons.module.css'

const Button = ({
  children,
  onClick = () => {},
  className = '',
  disabled = false,
  isLoading = false,
  type,
  isLink = false,
  href,
  ...otherOptionalAttrs
}) => {
  const buttonClassName = cn(
    'rounded-lg border py-3 px-4 flex justify-center items-center gap-2 text-sm font-medium shadow-button transition-all duration-300 ease-in-out cursor-pointer'
  )
  return isLink ? (
    <Link
      className={cn(buttonClassName, className, !href && 'cursor-not-allowed')}
      href={href}
      {...otherOptionalAttrs}
    >
      {children}
    </Link>
  ) : (
    <button
      type={type}
      className={cn(
        buttonClassName,
        className,
        disabled && 'cursor-not-allowed'
      )}
      onClick={onClick}
      disabled={disabled || isLoading}
      {...otherOptionalAttrs}
    >
      {children}
    </button>
  )
}

const makeColoredButton = ({
  color,
  defaultIsLink = false,
  iconColor,
  defaultTextValue = '',
  defaultPrependIcon = ''
}) => {
  return function ColoredButton({
    text = defaultTextValue,
    title = null,
    onClick,
    type = 'button',
    disabled,
    isLoading,
    children,
    PrependIcon = defaultPrependIcon,
    AppendIcon,
    iconParams = { width: 24, height: 24 },
    className,
    isLink = defaultIsLink,
    href,
    ...props
  }) {
    return (
      <Button
        type={type}
        onClick={onClick}
        className={cn(color, className, isLoading && 'button-loading relative')}
        disabled={disabled || isLoading}
        title={title}
        isLink={isLink}
        href={href}
        {...props}
      >
        {isLoading ? (
          <span className='absolute left-1/2 -translate-x-1/2'>
            <ButtonLoader />
          </span>
        ) : (
          <></>
        )}
        {PrependIcon && (
          <PrependIcon className={cn(iconColor)} {...iconParams} />
        )}
        {children ? children : text ? <span>{text}</span> : <></>}
        {AppendIcon && <AppendIcon className={cn(iconColor)} {...iconParams} />}
      </Button>
    )
  }
}

export const PrimaryButton = makeColoredButton({
  color: cn(ButtonStyles.primaryButton, 'text-white border-transparent'),
  iconColor: 'text-white'
})

export const SecondaryButton = makeColoredButton({
  color: cn(ButtonStyles.secondaryButton, 'text-white border-transparent'),
  iconColor: 'text-white'
})

export const TertiaryButton = makeColoredButton({
  color: cn(
    'text-  text-primary_text bg-[#E0F1FF] border border-[#B9D7EF] shadow-none'
  )
})

export const MapButton = makeColoredButton({
  color: 'text-[#E3E1FF] border border-[#E3E3E3] bg-[#262262]',
  defaultPrependIcon: LocationIcon,
  defaultIsLink: true
})

export default Button
