import React from 'react'
import ConfirmationModal from '../confirmation-modals/ConfirmationModal'

export default function LogoutConformation({
  isOpen = false,
  title = 'Confirm Logout',
  description = 'Are you sure you want to log out? Make sure you have completed all your tasks before logging out.',
  closeButtonClick = () => { },
  onConfirm = () => { },
  isPrimaryButtonLoading = false,
  PrimaryButtonText = 'Logout'
}) {
  return (
    <ConfirmationModal
      isOpen={isOpen}
      src={`/images/modals/logout-confirmation.png`}
      title={title}
      description={description}
      width={180}
      height={180}
      closeButtonClick={closeButtonClick}
      PrimaryButtonClick={onConfirm}
      isPrimaryButtonLoading={isPrimaryButtonLoading}
      PrimaryButtonText={PrimaryButtonText}
    />
  )
}
