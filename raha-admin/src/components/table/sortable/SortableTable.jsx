import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  rectSortingStrategy,
  SortableContext,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import React, { useEffect, useState } from "react";
import { NoDataRow, TableHeader, TableWrapper } from "../GenericTable";
import SortableTableRow from "./SortableTableRow";
import TableBackdropLoader from "../TableBackdropLoader";

const SortableTable = ({
  data = [],
  handleSort = () => {},
  disabled = false,
  columns = [
    {
      title: "",
      key: "",
      customHeader: () => {},
      headerClassName: "",
      dataClassName: "",
      customComponent: () => {},
      isHidden: false,
    },
  ],
  dataLoading = false,
  tableSortLoading = false,
  tableFooter = <></>,
  customNoDataFound,
  notDataFoundMessage,
  loadingText="",
  haveRowClick = false,
  rowClickAction = () => {}
}) => {
  const [tableData, setTableData] = useState(data);

  useEffect(() => {
    setTableData(data);
  }, [data]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        delay: 200, // Delay in milliseconds before the drag starts
        tolerance: 5, // Tolerance in pixels to allow for small movements before the drag starts
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      const oldIndex = tableData.findIndex((item) => item.id === active.id);
      const newIndex = tableData.findIndex((item) => item.id === over.id);
      const newArray = arrayMove([...tableData], oldIndex, newIndex);

      handleSort({
        oldIndex,
        newIndex,
        itemId: active.id,
        revertChanges: () => setTableData(tableData),
      });
      setTableData(newArray);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        disabled={disabled}
        items={tableData.map((row) => row.id)}
        strategy={rectSortingStrategy}
      >
        <TableWrapper>
          <div className="w-full overflow-x-auto">
            <table className="table-auto min-w-full">
              <TableHeader columns={columns} />
              <tbody className="relative">
                {
                  /* dataLoading ? (
                  <TableSkeletonLoader columns={columns.length} />
                ) : */ tableData?.length > 0 ? (
                    tableData?.map((row, rowIndex) => (
                      <SortableTableRow
                        disabled={disabled}
                        key={row.id}
                        columns={columns}
                        rowIndex={rowIndex}
                        row={row}
                        haveRowClick = {haveRowClick}
                        rowClickAction = {rowClickAction}
                      />
                    ))
                  ) : customNoDataFound ? (
                    customNoDataFound(columns.length)
                  ) : (
                    <NoDataRow
                      columnsSpan={columns.length}
                      text={notDataFoundMessage}
                    />
                  )
                }
                {(tableSortLoading || dataLoading) && (
                  <TableBackdropLoader loadingText={loadingText} columnsLength={columns.length} />
                )}
              </tbody>
            </table>
          </div>
          {tableFooter}
        </TableWrapper>
      </SortableContext>
    </DndContext>
  );
};

export default SortableTable;
