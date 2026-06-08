import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import React from "react";
import { TableRow } from "../GenericTable";
import { cn } from "@/utils/class-utils";

const SortableTableRow = ({
  row = {},
  columns = [],
  rowIndex,
  disabled,
  haveRowClick,
  rowClickAction
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: row.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    cursor: disabled ? "default" : haveRowClick? isDragging ? "grabbing":"pointer" : isDragging ? "grabbing" : "default",
  };

  return (
    <TableRow
      // className={cn(haveRowClick ? "cursor-pointer": "!cursor-default")}
      onClick ={() => rowClickAction(row, rowIndex)}
      ref={setNodeRef}
      columns={columns}
      row={row}
      rowIndex={rowIndex}
      trProps={haveRowClick?{
        style,
        ...attributes,
      }:{
        style,
        ...attributes,
        ...listeners,
      }}
    />
  );
};

export default SortableTableRow;
