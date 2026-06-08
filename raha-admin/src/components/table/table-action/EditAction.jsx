import React from 'react'
import TableAction from './TableAction'
import { EditPencilUnderLine } from '@/components/Icons'

const EditAction = ({
  width = 16,
  height = 16,
  onClick,
  toolTipContainerClassName,
  ...editActionParams
}) => {
  return (
    <TableAction
      toolTipContainerClassName={toolTipContainerClassName}
      title={'Edit'}
      className={'text-primary cursor-pointer'}
      onClick={onClick}
      Icon={EditPencilUnderLine}
      iconParams={(width, height)}
      {...editActionParams}
    />
  )
}

export default EditAction
