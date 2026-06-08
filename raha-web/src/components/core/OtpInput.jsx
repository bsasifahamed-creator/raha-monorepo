import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'
import MainButton from './MainButton'
import { InputOTP } from '../ui/input-otp'

import { EditIcon } from '../icons/Icons'

const OtpInput = ({
  error,
  setError,
  onVerify,
  onResend,
  onEdit,
  phoneNumber,
  buttonText,
  isLoading
}) => {
  const otpWrapperRef = useRef(null)

  const [otp, setOtp] = useState('')
  const [timeLeft, setTimeLeft] = useState(60)

  // Timer for OTP resend
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const t = setTimeout(() => {
      const firstInput = otpWrapperRef.current?.querySelector('input')
      firstInput?.focus()
    }, 50)

    return () => clearTimeout(t)
  }, [])

  // Formatting time left for OTP resend
  const formattedTime = `${String(Math.floor(timeLeft / 60)).padStart(
    2,
    '0'
  )}:${String(timeLeft % 60).padStart(2, '0')}`

  const handleSubmit = (value) => {
    if (!value || value.length !== 5) {
      setError('Enter a valid OTP')
      return
    }

    onVerify?.(value)
  }

  return (
    <div className='flex flex-col gap-6'>
      <div className='flex flex-col gap-1'>
        <span className='font-cygre-medium text-sm leading-[1.2] text-[#888888]'>
          We've sent a verification code to
        </span>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-1.5'>
            <span className='font-cygre-medium text-sm leading-[1.2] text-white'>
              {phoneNumber}
            </span>
            <div className='cursor-pointer' onClick={onEdit}>
              <EditIcon />
            </div>
          </div>
          <div
            className={cn(
              'font-cygre-semibold text-sm text-[#EB83FF]',
              timeLeft > 0 ? '' : 'cursor-pointer'
            )}
            onClick={() => {
              if (timeLeft > 0) return
              setTimeLeft(60)
              onResend?.()
            }}
          >
            {timeLeft > 0 ? formattedTime : 'Resend'}
          </div>
        </div>
      </div>

      <div className='flex flex-col gap-2'>
        <span className='font-cygre-medium text-sm leading-[1.2] text-[#888888]'>
          OTP
        </span>

        <div ref={otpWrapperRef}>
          <InputOTP
            maxLength={5}
            value={otp}
            onChange={(value) => {
              setOtp(value)
              setError('')

              if (value.length === 5) {
                onVerify?.(value)
              }
            }}
          >
            <InputOTP.Group>
              {[...Array(5)].map((_, index) => (
                <InputOTP.Slot key={index} index={index} />
              ))}
            </InputOTP.Group>
          </InputOTP>
        </div>

        {error && (
          <p className='font-cygre-medium text-xs text-red-500'>{error}</p>
        )}
      </div>

      <MainButton onClick={() => handleSubmit(otp)} isLoading={isLoading}>
        {buttonText}
      </MainButton>
    </div>
  )
}

export default OtpInput
