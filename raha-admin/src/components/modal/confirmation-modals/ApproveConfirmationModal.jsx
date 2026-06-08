import React from 'react'
import ConfirmationModal from './ConfirmationModal'

export default function ApproveConfirmationModal({
  isOpen = false,
  title = 'Confirm Approval',
  description = `Are you sure you want to approve this Partner? This action cannot be undone.`,
  closeButtonClick = () => {},
  onConfirm = () => {},
  isPrimaryButtonLoading = false,
}) {
  return (
    <ConfirmationModal
      isOpen={isOpen}
      src='/images/modals/delete-confirmation.png'
      title={title}
      description={description}
      width={200}
      height={140}
      closeButtonClick={closeButtonClick}
      PrimaryButtonClick={onConfirm}
      isPrimaryButtonLoading={isPrimaryButtonLoading}
    />
  )
}
