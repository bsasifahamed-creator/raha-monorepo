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
import CategoryCard, { CategoryWrapper } from "../CategoryCard";
import { cn } from "@/utils/class-utils";

const SortableCategory = ({
  deleteActionParams,
  haveImage,
  data = [],
  cardClassName,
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
  loadingText = "",
  haveCategoryClick = false,
  categoryClick = () => {},
  haveStrongBorder = false,
  sectionName = "",
  handleDelete = () => {},
  handleEdit = () => {},
  handleStatusToggle = ()=>{},
  deleteApiUrl = '',
  deleteSuccessCall = ()=>{},
  refetch = ()=>{},
  CustomCategoryCard,
  toggleActionParams,
  categoryWrapperClassName
}) => {
  const [categoryData, setCategoryData] = useState(data);

  useEffect(() => {
    setCategoryData(data);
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
      const oldIndex = categoryData.findIndex((item) => item.id === active.id);
      const newIndex = categoryData.findIndex((item) => item.id === over.id);
      const newArray = arrayMove([...categoryData], oldIndex, newIndex);

      handleSort({
        oldIndex,
        newIndex,
        itemId: active.id,
        revertChanges: () => setCategoryData(categoryData),
      });
      setCategoryData(newArray);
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
        items={categoryData?.map((category) => category?.id)}
        strategy={rectSortingStrategy}
      >
        <CategoryWrapper className={categoryWrapperClassName} >
          {
            /* dataLoading ? (
                  <TableSkeletonLoader columns={columns.length} />
                ) : */
            //  categoryData?.length > 0 ? (
            categoryData?.map((category, categoryIndex) => {
              return CustomCategoryCard?<CustomCategoryCard
                disabled={disabled}
                key={category.id}
                categoryIndex={categoryIndex}
                category={category}
                haveCategoryClick={haveCategoryClick}
                categoryClick={categoryClick}
                title={category?.title}
                // className={cn(haveStrongBorder && `border-b-[3px] border-[${category?.color}]`)}
                haveStrongBorder={haveStrongBorder}
                haveImage={haveImage}
                src={category?.image}
                count={category?.count}
                // deleteActionParams={{
                //   sectionName: { sectionName },
                //   onConfirm: (closeDeleteModal, setConfirmButtonLoading) => {
                //     handleDelete(
                //       closeDeleteModal,
                //       setConfirmButtonLoading,
                //       category,
                //       categoryIndex
                //     );
                //   },
                // }}
                deleteActionParams={{
                      sectionName: sectionName,
                      apiURL:deleteApiUrl,
                      id:category?.id,
                      refetch: refetch
                      // onConfirm: (
                      //   closeDeleteModal,
                      //   setConfirmButtonLoading
                      // ) => {
                      //   handleDelete(
                      //     closeDeleteModal,
                      //     setConfirmButtonLoading,
                      //     row
                      //   );
                      // },
                    }}
                toggleActionParams={{
                  initialIsChecked: category?.active,
                  onClick: (status) => {
                   handleStatusToggle(status, category, categoryIndex)
                  },
                }}
                editActionParams={{
                  onClick: () => {
                    handleEdit(category, categoryIndex);
                  },
                }}
              />:<CategoryCard
                disabled={disabled}
                key={category.id}
                categoryIndex={categoryIndex}
                category={category}
                haveCategoryClick={haveCategoryClick}
                categoryClick={categoryClick}
                title={category?.title}
                // className={cn(haveStrongBorder && `border-b-[3px] border-[${category?.color}]`)}
                haveStrongBorder={haveStrongBorder}
                haveImage={haveImage}
                src={category?.image}
                count={category?.count}
                // deleteActionParams={{
                //   sectionName: { sectionName },
                //   onConfirm: (closeDeleteModal, setConfirmButtonLoading) => {
                //     handleDelete(
                //       closeDeleteModal,
                //       setConfirmButtonLoading,
                //       category,
                //       categoryIndex
                //     );
                //   },
                // }}
                deleteActionParams={{
                      sectionName: sectionName,
                      apiURL:deleteApiUrl,
                      id:category?.id,
                      refetch: refetch,
                      successCall:deleteSuccessCall
                      // onConfirm: (
                      //   closeDeleteModal,
                      //   setConfirmButtonLoading
                      // ) => {
                      //   handleDelete(
                      //     closeDeleteModal,
                      //     setConfirmButtonLoading,
                      //     row
                      //   );
                      // },
                    }}
                toggleActionParams={{
                  initialIsChecked: category?.active,
                  onClick: (status) => {
                   handleStatusToggle(status, category, categoryIndex)
                  },
                }}
                editActionParams={{
                  onClick: () => {
                    handleEdit(category, categoryIndex);
                  },
                }}
              />
            })
            //   )
            //    : customNoDataFound ? (
            //     customNoDataFound(columns.length)
            //   ) : (
            //     <NoDataRow
            //       columnsSpan={columns.length}
            //       text={notDataFoundMessage}
            //     />
            //   )
          }
        </CategoryWrapper>
      </SortableContext>
    </DndContext>
  );
};

export default SortableCategory;
