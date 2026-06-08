import DeleteAction from './DeleteAction'
import EditAction from './EditAction'
import PlayAction from './PlayAction'
import ToggleAction from './ToggleAction'

export default function TableActions({
  haveToggleAction = false,
  haveEditAction = false,
  haveDeleteAction = false,
  havePlayAction = false,
  toggleActionParams,
  deleteActionParams,
  editActionParams = { onClick: undefined },
  playActionParams,
  children
}) {
  return (
    <div className="flex gap-[10px]">
      {haveToggleAction && <ToggleAction {...toggleActionParams} />}
      {havePlayAction && <PlayAction {...playActionParams}  /> }
       {haveDeleteAction && <DeleteAction {...deleteActionParams} />}
      {haveEditAction && <EditAction {...editActionParams} />}
     
      {children}
    </div>
  )
}
