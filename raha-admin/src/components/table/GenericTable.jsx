import { useMemo } from 'react'
import { cn } from '@/utils/class-utils'
import SortTableColumn from './SortTableColumn'
import TableBackdropLoader from './TableBackdropLoader'
import { getValueFromObject } from '@/utils/objectUtils'
import DefaultCheckBox from '../check-box/DefaultCheckBox'

const TableCheckbox = ({ checked, onChange = () => {} }) => (
  <div className='flex'>
    <DefaultCheckBox checked={checked} onChange={onChange} />
  </div>
)

const GenericTable = ({
  dataLoading = false,
  loadingText = '',
  data = [],
  rowClickAction = () => {},
  haveRowClick,
  columns = [
    {
      isSortable: false,
      title: '',
      key: '',
      customHeader: () => {},
      headerClassName: '',
      dataClassName: '',
      customComponent: () => {},
      isHidden: false
    }
  ],
  tableFooter,
  notDataFoundMessage,
  wrapperClassName,
  tbodyClassName,
  theadClassName,
  rowClassName = () => '',
  haveRowSelectOption = false,
  onSelectedItemsChange = (items) => {},
  setListData = () => {},
  selectedItems = [],
  itemUniqueKey = 'id',
  tableWrapperClassName
}) => {
  const isSelectedAll = useMemo(() => {
    if (selectedItems.length) {
      return data.length === selectedItems.length
    }
  }, [selectedItems])

  return (
    <TableWrapper className={tableWrapperClassName}>
      <div className={cn('w-full overflow-x-auto', wrapperClassName)}>
        <table className='min-w-full table-auto'>
          <TableHeader
            // haveAllRowCheck = {haveAllRowCheck}
            setListData={setListData}
            columns={columns}
            className={theadClassName}
            haveRowSelectOption={haveRowSelectOption}
            isSelectedAll={isSelectedAll}
            onSelectedItemsChange={onSelectedItemsChange}
            itemUniqueKey={itemUniqueKey}
            data={data}
          />
          <TableBody
            columns={columns}
            onSelectedItemsChange={onSelectedItemsChange}
            isSelectedAll={isSelectedAll}
            haveRowSelectOption={haveRowSelectOption}
            data={data}
            dataLoading={dataLoading}
            rowClickAction={rowClickAction}
            haveRowClick={haveRowClick}
            rowClassName={rowClassName}
            notDataFoundMessage={notDataFoundMessage}
            className={cn('font-medium text-[#535C79]', tbodyClassName)}
            loadingText={loadingText}
            selectedItems={selectedItems}
            itemUniqueKey={itemUniqueKey}
          />
          {tableFooter && (
            <TableFooter columns={columns}>{tableFooter}</TableFooter>
          )}
        </table>
      </div>
    </TableWrapper>
  )
}

export const TableWrapper = ({ children, className }) => (
  <div
    className={cn(
      'w-full overflow-x-auto rounded-lg border border-[#E3E6EA]',
      className
    )}
  >
    {children}
  </div>
)

export const TableHeader = ({
  columns = [],
  className,
  haveRowSelectOption = false,
  isSelectedAll = false,
  onSelectedItemsChange = () => {},
  data = []
}) => (
  <thead className={className}>
    <tr className='border-b border-[#E3E6EA] bg-[#F2F3F3]'>
      {haveRowSelectOption && data?.length !== 0 && (
        <th className='p-2'>
          <TableCheckbox
            checked={isSelectedAll}
            onChange={(e) => {
              e.stopPropagation()
              if (e.target.checked) {
                return onSelectedItemsChange(data)
              }
              return onSelectedItemsChange([])
            }}
          />
        </th>
      )}
      {columns.map((column, colIndex) => (
        <th
          key={colIndex}
          className={cn(
            'text-primary_text p-3 text-start text-xs font-semibold last:border-l last:border-l-[#E3E6EA]',
            column.noBorder && 'border-none',
            column.headerClassName
          )}
        >
          {column.isSortable ? (
            <SortTableColumn onClick={column?.onSort}>
              {column?.customHeader ? (
                column.customHeader()
              ) : (
                <span>{column?.title}</span>
              )}
            </SortTableColumn>
          ) : column?.customHeader ? (
            column.customHeader()
          ) : (
            column?.title
          )}
        </th>
      ))}
    </tr>
  </thead>
)

export const TableBody = ({
  columns = [],
  data = [],
  dataLoading = false,
  rowClickAction,
  haveRowClick,
  notDataFoundMessage,
  className,
  loadingText = '',
  haveRowSelectOption = false,
  isSelectedAll = false,
  selectedItems = [],
  rowClassName = () => '',
  onSelectedItemsChange = () => {},
  itemUniqueKey = 'id'
}) => (
  <tbody className={cn('relative', className)}>
    {data?.length > 0 ? (
      data?.map((row, rowIndex) => (
        <TableRow
          onSelectedItemsChange={onSelectedItemsChange}
          haveRowSelectOption={haveRowSelectOption}
          className={cn(
            haveRowClick ? 'cursor-pointer' : '',
            rowClassName(row, rowIndex)
          )}
          onClick={() => rowClickAction(row, rowIndex)}
          row={row}
          columns={columns}
          key={rowIndex}
          rowIndex={rowIndex}
          isSelectedAll={isSelectedAll}
          selectedItems={selectedItems}
          itemUniqueKey={itemUniqueKey}
        />
      ))
    ) : (
      <NoDataRow
        columnsSpan={columns.length}
        text={notDataFoundMessage}
        dataLoading={dataLoading}
      />
    )}
    {dataLoading && (
      <TableBackdropLoader
        loadingText={loadingText}
        columnsLength={columns.length}
      />
    )}
  </tbody>
)

export const TableRow = ({
  columns = [],
  row = {},
  ref,
  className,
  onClick,
  trProps = {},
  rowIndex = null,
  haveRowSelectOption = false,
  isSelectedAll = false,
  selectedItems = [],
  onSelectedItemsChange = () => {},
  itemUniqueKey = 'id'
}) => {
  const itemSelected = selectedItems.some(
    (eachSelectedItem) => eachSelectedItem[itemUniqueKey] === row[itemUniqueKey]
  )
  return (
    <tr
      onClick={onClick}
      className={cn(
        'text-primary-grey group hover:text-primary-black group border-b border-[#F0F2F5] bg-white hover:bg-[#F9F4FF]',
        className
      )}
      ref={ref}
      {...trProps}
    >
      {haveRowSelectOption && (
        <td className='p-2'>
          <TableCheckbox
            checked={isSelectedAll || itemSelected}
            onChange={(e) => {
              e.stopPropagation()
              if (e.target.checked) {
                return onSelectedItemsChange([...selectedItems, row])
              }
              return onSelectedItemsChange(
                selectedItems.filter(
                  (eachItem) => eachItem[itemUniqueKey] !== row[itemUniqueKey]
                )
              )
            }}
          />
        </td>
      )}
      {columns.map(
        (column, columnIndex) =>
          !column.isHidden && (
            <TableData key={columnIndex} column={column}>
              {column?.customComponent
                ? column.customComponent(row, rowIndex)
                : getValueFromObject(row, column?.key)}
            </TableData>
          )
      )}
    </tr>
  )
}

export const TableData = ({ column, children }) => {
  return (
    <td
      className={cn(
        'px-3 py-2 text-xs last:border-l last:border-l-[#E3E6EA]',
        column.noBorder && 'border-none',
        column.dataClassName
      )}
    >
      {children}
    </td>
  )
}

export const TableFooter = ({ children }) => {
  return <tfoot>{children}</tfoot>
}

export const NoDataRow = ({
  columnsSpan = 1,
  text = 'No data found',
  className,
  dataLoading,
  children
}) => {
  return (
    <tr>
      <td
        colSpan={columnsSpan}
        className={cn(
          'h-[300px] bg-white p-5 text-center text-sm font-medium',
          className
        )}
      >
        {!dataLoading && (children || text)}
      </td>
    </tr>
  )
}

export default GenericTable
