import { Delete } from '@/components/Icons'
import DeleteConfirmation from '@/components/modal/confirmation-modals/DeleteConfirmation'
import { cn } from '@/utils/class-utils'
import {
  makeProfileDELETECall,
  makeProfilePOSTCall
} from '@/methods/APICallHandlers'
import { failedToast, successToast } from '@/methods/toastHelper'
import { replaceUrlParams, sanitizeResponseMessage } from '@/utils/stringUtils'
import React, { useState, useTransition } from 'react'
import TableAction from './TableAction'

export default function DeleteAction({
  className = '',
  width = 16,
  height = 16,
  onConfirm = () => {},
  sectionName = '',
  description = '',
  apiURL,
  id,
  otherRequestParams = {},
  refetch = () => {},
  successCall = () => {},
  toolTipContainerClassName
}) {
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [confirmButtonLoading, startTransition] = useTransition()

  const handleDelete = () => {   
    startTransition(()=>makeProfilePOSTCall({
      urlPath: apiURL,
      reqBody: { id: id, ...otherRequestParams },
      successCallBack: () => {
        successToast('Deleted successfully')
        successCall()
        refetch()
      },
      errorCallBack: (res) => {
        failedToast(
          sanitizeResponseMessage(
            res?.message,
            'Delete failed. Something went wrong.'
          )
        )
      },
      finalCallBack: () => {
        setShowDeleteModal(false)
      }
    }))
  }   

  return (
    <>
      <TableAction
        title={'Delete'}
        onClick={() => {
          setShowDeleteModal(true)
        }}
        className={cn('text-[#B21500] cursor-pointer w-fit', className)}
        Icon={Delete}
        iconParams={(width, height)}
        toolTipContainerClassName={toolTipContainerClassName}
      />
      {showDeleteModal && (
        <DeleteConfirmation
          isPrimaryButtonLoading={confirmButtonLoading}
          isOpen={showDeleteModal}
          closeButtonClick={() => {
            setShowDeleteModal(false)
          }}
          onConfirm={
            //   () => {
            //   onConfirm(() => setShowDeleteModal(false), setConfirmButtonLoading);
            // }
            handleDelete
          }
          description={
            description
              ? description
              : `Are you sure you want to delete this ${sectionName}? This action cannot be undone.`
          }
        />
      )}
    </>
  )
}
