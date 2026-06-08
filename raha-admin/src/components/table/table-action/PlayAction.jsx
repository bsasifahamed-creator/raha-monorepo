import React from 'react'
import TableAction from './TableAction'
import { PlayActionIcon } from '@/components/Icons'

const PlayAction = ({
  width = 16,
  height = 16,
  onClick = ()=>{},
  toolTipContainerClassName,
  iconParams,
  ...playActionParams
}) => {
  return (
    <TableAction
      toolTipContainerClassName={toolTipContainerClassName}
      title={'Edit'}
      className={'text-[#2797F1] cursor-pointer'}
      onClick={onClick}
      Icon={PlayActionIcon}
      iconParams={{width, height, ...iconParams}}
      {...playActionParams}
    />
  )
}

export default PlayAction
