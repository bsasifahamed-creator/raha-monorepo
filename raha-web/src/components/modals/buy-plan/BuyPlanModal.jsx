'use client'

import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import Cookies from 'js-cookie'
import { toast } from 'sonner'

import { cn } from '@/lib/utils'
import customer from '@/api/customer'
import LoginModal from '../LoginModal'
import MainButton from '../../core/MainButton'
import { Dialog } from '@/components/ui/dialog'
import { usePlanData } from './hooks/usePlanData'
import { Checkbox } from '@/components/ui/checkbox'
import { loginUser } from '@/store/slices/userSlice'
import { userRoleKey } from '@/constants/api-constants'
import MemberRegisterModal from '../MemberRegisterModal'
import paymentTransaction from '@/api/paymentTransaction'
import { useCustomerData } from './hooks/useCustomerData'
import MemberDetailsStep from './steps/MemberDetailsStep'
import ReviewComplianceStep from './steps/ReviewComplianceStep'
import { memberDetailsSchema } from './helpers/memberDetailsSchema'
import PaymentConfirmationStep from './steps/PaymentConfirmationStep'
import { USER_ROLE, VAT_PERCENTAGE } from '@/constants/app-constants'
import { makeProfilePOSTCall } from '@/helpers/api/api-call-handlers-client'
import {
  sanitizeDate,
  sanitizeResponseMessage,
  sanitizeString
} from '@/utils/string-utils'

export default function BuyPlanModal({
  buttonText,
  buttonClassName,
  planId,
  defaultValue,
  onSuccess
}) {
  const { user, isLoggedIn } = useSelector((state) => state?.user)
  const userRole = Cookies.get(userRoleKey)
  const isMember = userRole === 'Member'

  const [isModalOpen, setModalOpen] = useState(false)
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [isLoginModalOpen, setLoginModalOpen] = useState(false)
  const [isRegisterModalOpen, setRegisterModalOpen] = useState(false)

  const [files, setFiles] = useState([])
  const [errors, setErrors] = useState({})
  const [isLoading, setLoading] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState(1)
  const [memberDetails, setMemberDetails] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    emiratesId: '',
    dateOfBirth: '',
    termsAccepted: false
  })

  useEffect(() => {
    if (defaultValue) {
      setMemberDetails((prev) => ({
        ...prev,
        fullName: defaultValue?.fullName || '',
        phoneNumber: defaultValue?.phoneNumber || '',
        email: defaultValue?.email || ''
      }))
    }
  }, [defaultValue])

  useEffect(() => {
    if (isLoggedIn && isRegisterModalOpen) {
      setRegisterModalOpen(false)
      setModalOpen(true)
    }
  }, [isLoggedIn, isRegisterModalOpen])

  const planData = usePlanData({
    planId,
    currentStepIndex,
    selectedPlan,
    setSelectedPlan,
    isModalOpen,
    isMember
  })

  const shouldFetchCustomer =
    isModalOpen &&
    currentStepIndex === 0 &&
    !defaultValue &&
    userRole === 'Member'

  useCustomerData({
    shouldFetchCustomer,
    files,
    setFiles,
    memberDetails,
    userRole,
    setMemberDetails
  })

  const handleMemberDetailsSubmit = () => {
    const validation = memberDetailsSchema.safeParse(memberDetails)
    if (!validation.success) {
      const fieldErrors = {}
      validation.error.issues.forEach((issue) => {
        fieldErrors[issue.path[0]] = issue.message
      })
      setErrors(fieldErrors)
      return
    }

    setLoading(true)

    const payload = {
      fullName: sanitizeString(memberDetails.fullName),
      phoneNumber: sanitizeString(memberDetails.phoneNumber),
      email: sanitizeString(memberDetails.email),
      emiratesId: sanitizeString(memberDetails.emiratesId),
      dateOfBirth: sanitizeDate(memberDetails.dateOfBirth)
    }

    makeProfilePOSTCall({
      urlPath: customer.insert,
      urlPrefix: USER_ROLE[userRole],
      reqBody: payload,
      successCallBack: () => {
        loginUser({ user: payload })
        setCurrentStepIndex((i) => i + 1)
      },
      errorCallBack: (err) => {
        toast.error(sanitizeResponseMessage(err?.message))
      },
      finalCallBack: () => {
        setLoading(false)
      }
    })
  }

  // const handleDocumentsSubmit = () => {
  //   // if (files.length < 2) {
  //   //   setErrors((prev) => ({
  //   //     ...prev,
  //   //     documents: 'Please upload 2 documents before continuing.'
  //   //   }))
  //   //   return
  //   // }

  //   setCurrentStepIndex((i) => i + 1)
  // }

  const prevStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((i) => i - 1)
    }
  }

  // const handleFileChange = (e) => {
  //   const newFiles = Array.from(e.target.files || [])
  //   if (newFiles.length === 0) return

  //   const selectedFiles = newFiles.slice(0, 2)

  //   for (const file of selectedFiles) {
  //     const formData = new FormData()
  //     formData.append('file', file)
  //     formData.append('phoneNumber', sanitizeString(memberDetails.phoneNumber))

  //     makeProfilePOSTCall({
  //       urlPath: customer.uploadDocument,
  //       reqBody: formData,
  //       urlPrefix: USER_ROLE[userRole],
  //       successCallBack: () => {
  //         setFiles((prev) => {
  //           const combined = [...prev, ...selectedFiles]
  //           return combined.slice(0, 2)
  //         })
  //         setErrors((prev) => {
  //           const updated = { ...prev }
  //           delete updated.documents
  //           return updated
  //         })
  //       },
  //       errorCallBack: (err) => {
  //         toast.error(sanitizeResponseMessage(err?.message))
  //       }
  //     })
  //   }
  // }

  // const handleRemove = (index) => {
  //   const fileToRemove = files[index]
  //   if (!fileToRemove) return

  //   makeProfilePOSTCall({
  //     urlPath: customer.deleteDocument,
  //     urlPrefix: USER_ROLE[userRole],
  //     reqBody: {
  //       phoneNumber: sanitizeString(memberDetails.phoneNumber),
  //       index
  //     },
  //     successCallBack: () => {
  //       setFiles((prev) => prev.filter((_, i) => i !== index))
  //     },
  //     errorCallBack: (err) => {
  //       toast.error(sanitizeResponseMessage(err?.message))
  //     }
  //   })
  // }

  const handlePlanChange = (value) => {
    setSelectedPlan(Number(value))
  }

  const handleSubmitPaymentConfirmation = () => {
    setLoading(true)

    const origin = window.location.origin
    const payload = {
      planId: planData?._id,
      phoneNumber: memberDetails?.phoneNumber,
      successUrl: `${origin}/payment/success`,
      cancelUrl: `${origin}/payment/cancel`
    }

    makeProfilePOSTCall({
      urlPath: paymentTransaction.createCheckout,
      urlPrefix: USER_ROLE[userRole],
      reqBody: payload,
      successCallBack: ({ data }) => {
        const checkoutUrl = data?.checkoutUrl
        const paymentId = data?.paymentId

        if (checkoutUrl) {
          // Store paymentId for polling on the success page
          if (paymentId) {
            localStorage.setItem('pendingPaymentId', paymentId)
          }
          window.location.href = checkoutUrl
        } else {
          toast.error('Failed to initiate payment. Please try again.')
          setLoading(false)
        }
      },
      errorCallBack: (err) => {
        toast.error(sanitizeResponseMessage(err?.message))
        setLoading(false)
      }
    })
  }
  const amount = isMember ? planData?.amount : planData?.affiliateAmount
  const vatAmount = (amount * VAT_PERCENTAGE) / 100
  const totalPayable = (amount + vatAmount).toFixed(2)

  const steps = [
    {
      title: 'Member Details',
      description: `We'll use these details to issue your digital card instantly.`,
      component: (
        <MemberDetailsStep
          memberDetails={memberDetails}
          setMemberDetails={setMemberDetails}
          errors={errors}
          setErrors={setErrors}
          isMember={isMember}
          user={user}
        />
      ),
      onButtonClick: handleMemberDetailsSubmit
    },

    // {
    //   title: 'Review & Compliance',
    //   description:
    //     'Confirm your details and verify identity for KYC compliance.',
    //   component: (
    //     <ReviewComplianceStep
    //       memberDetails={memberDetails}
    //       files={files}
    //       errors={errors}
    //       handleFileChange={handleFileChange}
    //       handleRemove={handleRemove}
    //     />
    //   ),
    //   onButtonClick: handleDocumentsSubmit
    // },

    {
      title: 'Payment & Confirmation',
      description: 'Securely complete your purchase below.',
      component: (
        <PaymentConfirmationStep
          memberDetails={memberDetails}
          isMember={isMember}
          selectedPlan={selectedPlan}
          handlePlanChange={handlePlanChange}
          totalPayable={totalPayable}
          planData={planData}
        />
      ),
      onButtonClick: handleSubmitPaymentConfirmation
    }
  ]

  const resetModalState = () => {
    setCurrentStepIndex(0)
    setFiles([])
    setErrors({})
    setSelectedPlan(1)
  }

  const openMemberRegisterModal = () => {
    setLoginModalOpen(false)
    setRegisterModalOpen(true)
  }

  const handleOpenLoginModal = () => {
    setRegisterModalOpen(false)
    setLoginModalOpen(true)
  }

  return (
    <>
      <MainButton
        onClick={() => {
          if (!isLoggedIn) {
            setLoginModalOpen(true)
            return
          }
          setModalOpen(true)
        }}
        className={buttonClassName}
      >
        {buttonText}
      </MainButton>

      <Dialog
        open={isModalOpen}
        onOpenChange={() => {
          setModalOpen(false)
          resetModalState()
        }}
      >
        <Dialog.Content className='flex max-h-[100svh] flex-col gap-5 overflow-y-auto xl:min-w-[690px]'>
          <Dialog.Header>
            <div className='flex flex-col gap-5'>
              <Dialog.Title>Checkout & Compliance</Dialog.Title>

              <div className='h-1 w-full rounded-lg bg-white/10'>
                <div
                  className='h-full rounded-lg bg-gradient-to-r from-[#6B4DB7] to-[#C664D5] transition-all duration-300'
                  style={{ width: `${((currentStepIndex + 1) / 3) * 100}%` }}
                />
              </div>
            </div>
          </Dialog.Header>

          <div>
            <div className='font-cygre-semibold text-[16px]'>
              {steps[currentStepIndex].title}
            </div>
            <div className='font-cygre-book text-sm text-white/60'>
              {steps[currentStepIndex].description}
            </div>
          </div>

          <div className='h-0.5 bg-gradient-to-r from-[#6b4db730] to-[#fff0]' />

          <div
            className={cn(
              'flex flex-col gap-2',
              currentStepIndex === 0 && 'gap-5'
            )}
          >
            {steps[currentStepIndex].component}

            <div className='flex justify-between'>
              {currentStepIndex > 0 ? (
                <MainButton
                  variant='secondary'
                  onClick={prevStep}
                  className='h-12 bg-transparent !text-white/40 drop-shadow-[4px_4px_8px_rgba(0,0,0,0.1)] backdrop-blur-sm'
                >
                  Back
                </MainButton>
              ) : (
                <div className='self-center'>
                  <label className='font-cygre-semibold flex items-center gap-1.5 text-xs text-white/60'>
                    <Checkbox
                      id='terms'
                      checked={memberDetails.termsAccepted}
                      onCheckedChange={(checked) => {
                        setErrors({})
                        setMemberDetails({
                          ...memberDetails,
                          termsAccepted: checked
                        })
                      }}
                    />
                    <p>
                      I agree to the <span className='text-white'>Terms</span>{' '}
                      and <span className='text-white'>Privacy Policy.</span>
                    </p>
                  </label>

                  {errors.termsAccepted && (
                    <p className='font-cygre-medium ml-5.5 text-xs text-red-500'>
                      {errors.termsAccepted}
                    </p>
                  )}
                </div>
              )}

              <MainButton
                onClick={steps[currentStepIndex].onButtonClick}
                className='h-12'
                isLoading={isLoading}
              >
                {currentStepIndex === steps.length - 1
                  ? 'Confirm & Pay'
                  : 'Continue'}
              </MainButton>
            </div>
          </div>
        </Dialog.Content>
      </Dialog>



      {isLoginModalOpen && (
        <LoginModal
          open={isLoginModalOpen}
          onClose={() => setLoginModalOpen(false)}
          onSuccess={() => setModalOpen(true)}
          openMemberRegisterModal={openMemberRegisterModal}
          type='Member'
        />
      )}

      {isRegisterModalOpen && (
        <MemberRegisterModal
          open={isRegisterModalOpen}
          onClose={() => setRegisterModalOpen(false)}
          openLogin={handleOpenLoginModal}
        />
      )}
    </>
  )
}
