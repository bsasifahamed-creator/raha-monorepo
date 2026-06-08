import { cn } from '@/utils/class-utils'
import { useRef, useState } from 'react'
import {
  PrimaryButton,
  SecondaryButton,
  TertiaryButton
} from '../button/Button'
import { XIcon } from '../Icons'

const defaultCloseButtonParams = {
  text: 'Cancel',
  type: 'button',
  className: '',
  onClick: undefined,
  isLoading: undefined
}

const defaultPrimaryButtonParams = {
  text: 'Submit',
  type: 'submit',
  className: '',
  onClick: undefined
}

const defaultTertiaryButton = {
  text: 'Skip',
  type: 'button',
  className: '',
  onClick: undefined
}

const ModalFooter = ({
  className,
  children,
  haveCloseButton = false,
  askConfirmOnClose = false,
  closeButtonParams = defaultCloseButtonParams,
  closeModal = () => {},
  havePrimaryButton = false,
  primaryButtonParams = defaultCloseButtonParams,
  haveTertiaryButton = false,
  tertiaryButtonParams = defaultTertiaryButton,
}) => {
  const [showConfirm, setShowConfirm] = useState(false)
  return (
    children || (
      <div
        className={cn(
          'px-6 py-4 bg-white flex gap-3 items-center justify-end rounded-b-2xl',
          className
        )}
      >
        {askConfirmOnClose && showConfirm ? (
          <CloseConfirm
            onCancel={() => setShowConfirm(false)}
            onConfirm={closeModal}
          />
        ) : (
          <>
          {
            haveTertiaryButton && <TertiaryButton {...tertiaryButtonParams} />
          }
            {haveCloseButton && (
              <SecondaryButton
                {...defaultCloseButtonParams}
                {...closeButtonParams}
                onClick={
                  askConfirmOnClose
                    ? () => setShowConfirm(true)
                    : closeButtonParams.onClick || closeModal
                }
              />
            )}
            {havePrimaryButton && (
              <PrimaryButton
                {...defaultPrimaryButtonParams}
                {...primaryButtonParams}
              />
            )}
          </>
        )}
      </div>
    )
  )
}

const CloseConfirm = ({ onConfirm, onCancel }) => {
  const confirmRef = useRef()
  return (
    <div className="mx-auto w-full" ref={confirmRef}>
      <div className="text-primary_dark font-medium text-lg ">
        Are you sure you want to cancel the process?
      </div>
      <div className="text-secondary_text text-xs">
        All progress and input provided will be lost. Please confirm if you wish
        to proceed with the cancellation.
      </div>
      <div className="flex gap-2 justify-end mt-4">
        <SecondaryButton className={'py-2 px-4 text-xs'} onClick={onCancel}>
          No, continue process
        </SecondaryButton>
        <PrimaryButton
          iconParams={{ width: 12, height: 12 }}
          PrependIcon={XIcon}
          className="gap-[5px] py-2 px-4 text-xs items-center"
          onClick={onConfirm}
        >
          Yes, cancel
        </PrimaryButton>
      </div>
    </div>
  )
}

export default ModalFooter
