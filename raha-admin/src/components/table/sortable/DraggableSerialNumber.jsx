import { DragIcon } from "@/components/Icons";
import { cn } from "@/utils/class-utils";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import React from "react";

export default function DraggableSerialNumber({
  row,
  index,
  skip = 0,
  disabled = false,
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: row.id });

  const style = {
    // transform: CSS.Transform.toString(transform),
    // transition,
  };

  return (
    <div className="flex items-center gap-2 !min-h-[26px]">
      <span className={cn("group-hover:hidden")}>{index + skip + 1}</span>
      <div
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        className={cn(
          "hidden group-hover:inline-block",
          disabled ? "cursor-default" : "cursor-grab",
          isDragging && "cursor-grabbing"
        )}
      >
        <DragIcon  className={cn('max-h-full', isDragging && "hidden")} />
      </div>
    </div>
  );
}
