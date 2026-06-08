import React, { useCallback, useMemo } from 'react'
import ModalFooter from '../modal/ModalFooter'

const FormStepperFooter = ({
  steps = [],
  activeStepIndex,
  setActiveStepIndex = () => {},
  closeModal,
  submitText = 'Submit',
  nextText = 'Next',
  closeText = 'Cancel',
  validate = () => {},
  primaryButtonParams = {},
  setValue = () => {},
  defaultValues
}) => {
  const isLastStep = useMemo(
    () => activeStepIndex === steps.length - 1,
    [steps, activeStepIndex]
  )
  const nextStep = useCallback(async () => {
    const fields = steps[activeStepIndex]?.fields?.map((i) => i.name)
    const isValidated = await validate(fields)
    if (isValidated) {
      setActiveStepIndex((prev) => (prev < steps.length ? prev + 1 : prev))
    }
  })
  return (
    <ModalFooter
      haveCloseButton
      askConfirmOnClose
      havePrimaryButton
      closeModal={closeModal}
      haveTertiaryButton={steps[activeStepIndex]?.skippable}
      tertiaryButtonParams={{
        onClick: () => {
          steps[activeStepIndex]?.haveCustomOnSkip
            ? steps[activeStepIndex]?.onSkip()
            : steps[activeStepIndex]?.fields?.forEach((each) =>
                setValue(each?.name, defaultValues[each?.name])
              )
          setActiveStepIndex((prev) => (prev < steps.length ? prev + 1 : prev))
        },
        className: 'font-medium text-sm py-3 px-7 mr-auto',
        text: 'Skip'
      }}
      closeButtonParams={{ text: closeText }}
      primaryButtonParams={{
        text: isLastStep ? submitText : nextText,
        type: isLastStep ? 'submit' : 'button',
        onClick: (e) => {
          if (!isLastStep) {
            e.preventDefault()
            nextStep()
          }
        },
        ...primaryButtonParams
      }}
    ></ModalFooter>
  )
}

export default FormStepperFooter
