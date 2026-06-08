import React from 'react'
import Modal from '../../modal/Modal'
import Image from 'next/image'

export default function ConfirmationModal({
  isOpen = false,
  title = '',
  description = '',
  src = '',
  width = 200,
  height = 140,
  haveCloseButton = true,
  closeButtonText = 'Cancel',
  PrimaryButtonText = 'Confirm',
  closeButtonClick = () => {},
  PrimaryButtonClick = () => {},
  isPrimaryButtonLoading = false
}) {
  return (
    <Modal
      className={'max-w-[500px]'}
      isOpen={isOpen}
      isForm={false}
      isCustomHeader
      containerClassName={'p-0 '}
    >
      <Modal.Body>
        <div className="p-6 flex flex-col gap-6 items-center bg-gradient-to-b from-[#D4ECFF] to-[#F7F8FA]">
          <div>
            <Image
              src={src}
              width={width}
              height={height}
              alt="confirmation image"
            />
          </div>
          <div className="flex flex-col gap-2 text-center">
            <div className="font-semibold text-[22px] text-primary_text">
              {title}
            </div>
            <div className="font-normal text-[16px] text-secondary_text">
              {description}
            </div>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer
        className={'justify-center'}
        havePrimaryButton={true}
        haveCloseButton={haveCloseButton}
        primaryButtonParams={{
          text: PrimaryButtonText,
          onClick: PrimaryButtonClick,
          isLoading: isPrimaryButtonLoading
        }}
        closeButtonParams={{
          text: closeButtonText,
          onClick: closeButtonClick
        }}
      />

    </Modal>
  )
}
