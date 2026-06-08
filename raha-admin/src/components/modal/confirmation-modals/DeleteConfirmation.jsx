import React from "react";
import ConfirmationModal from "./ConfirmationModal";

export default function DeleteConfirmation({
  isOpen = false,
  title = "Confirm Deletion",
  description = "Are you sure you want to delete this customer? This action cannot be undone.",
  closeButtonClick = ()=>{},
  onConfirm = ()=>{},
  isPrimaryButtonLoading = false
}) {
  return (
    <ConfirmationModal
      isOpen={isOpen}
      src="/images/modals/delete-confirmation.png"
      title={title}
      description={description}
      width={200}
      height={140}
      closeButtonClick={closeButtonClick}
      PrimaryButtonClick={onConfirm}
      isPrimaryButtonLoading = {isPrimaryButtonLoading}
    />
  );
}
