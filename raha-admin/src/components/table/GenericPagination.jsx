'use client'

import { useMemo } from 'react'

import { cn } from '@/utils/class-utils'
import SelectInput from '../inputs/base/BasicSelectInput'

import { Chevron } from '../Icons'

const ChevronContainer = ({
  disabled,
  onClick = () => {},
  children,
  className = ''
}) => {
  return (
    <button
      className={`${
        disabled
          ? 'text-black_primary cursor-not-allowed bg-[#E9E9E9]'
          : 'bg-white'
      } flex items-center gap-1 rounded border border-[#E9E9E9] px-3 py-[5px] font-[400] ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  )
}

const GenericPagination = ({
  totalItems = 0,
  itemsPerPage,
  currentOffSet,
  updateOffsetHandle = () => {},
  hideShowingDetails = false,
  showUpdateLimit = false,
  updateLimitHandle = () => {}
}) => {
  const totalPageCount = useMemo(
    () => Math.ceil(totalItems / itemsPerPage),
    [totalItems, itemsPerPage]
  )

  const currentActivePageNumber = useMemo(
    () => Math.ceil(currentOffSet / itemsPerPage) + 1,
    [currentOffSet, itemsPerPage]
  )

  const buttonsToRender = useMemo(() => {
    const isFixedPageNumbers = totalPageCount <= 4
    const isPageNumberOnRelativeMiddle =
      currentActivePageNumber - 1 >= 2 &&
      totalPageCount - currentActivePageNumber > 1
    const initialButtons = [
      ...[
        ...Array(
          isFixedPageNumbers
            ? totalPageCount
            : isPageNumberOnRelativeMiddle
              ? 1
              : 2
        )
      ].map((_, index) => {
        return {
          navButton: false,
          isLeft: false,
          pageNumber: index + 1,
          disabled: currentActivePageNumber === index + 1
        }
      })
    ]
    if (!isFixedPageNumbers) {
      initialButtons.push({
        navButton: false,
        isLeft: false,
        pageNumber: '...',
        disabled: true
      })
    }

    if (isPageNumberOnRelativeMiddle && !isFixedPageNumbers) {
      initialButtons.push(
        ...[
          {
            navButton: false,
            isLeft: false,
            pageNumber: currentActivePageNumber,
            disabled: false
          },
          {
            navButton: false,
            isLeft: false,
            pageNumber: '...',
            disabled: true
          }
        ]
      )
    }

    initialButtons.push(
      ...[
        ...(isFixedPageNumbers
          ? []
          : isPageNumberOnRelativeMiddle
            ? [0]
            : [1, 0])
      ].map((difference) => {
        return {
          navButton: false,
          isLeft: false,
          pageNumber: totalPageCount - difference,
          disabled: 0
        }
      })
    )
    return initialButtons
  }, [currentActivePageNumber, totalPageCount])

  return (
    <div className='flex flex-col items-center gap-2'>
      {!hideShowingDetails && (
        <span className='text-xs font-normal text-[#666F8D]'>
          Showing
          {totalItems > 0 && (
            <>
              <span className=''> {currentOffSet + 1}</span> to
              <span className=''>
                {' '}
                {totalItems <= currentOffSet + itemsPerPage
                  ? totalItems
                  : currentOffSet + itemsPerPage}
              </span>{' '}
              of
            </>
          )}
          <span className=''> {totalItems || 0}</span> entries
        </span>
      )}

      <div className='flex w-full flex-wrap items-center justify-center gap-2'>
        {showUpdateLimit && (
          <UpdateLimit
            limit={itemsPerPage}
            totalCount={totalItems}
            updateOffset={updateOffsetHandle}
            setLimit={updateLimitHandle}
          />
        )}
        <div className='flex items-center justify-center gap-1.5 text-sm font-normal transition-all'>
          <ChevronContainer
            onClick={() => updateOffsetHandle(currentOffSet - itemsPerPage)}
            disabled={currentActivePageNumber <= 1}
          >
            <Chevron
              height={16}
              width={16}
              className={cn(
                currentActivePageNumber <= 1
                  ? 'text-black_primary'
                  : 'text-[#E5E6E8]'
              )}
            />
            <span className='text-black_primary font-light'>Back</span>
          </ChevronContainer>

          {buttonsToRender.map((buttonToRender, index) => {
            return (
              <button
                key={index}
                onClick={() => {
                  return buttonToRender.navButton
                    ? buttonToRender.clickAction()
                    : updateOffsetHandle(
                        (buttonToRender.pageNumber - 1) * itemsPerPage
                      )
                }}
                className={
                  buttonToRender.navButton && !buttonToRender.disabled
                    ? 'cursor-pointer'
                    : undefined
                }
                disabled={buttonToRender.disabled}
              >
                <div
                  key={index}
                  className={cn(
                    'text-black_primary flex min-h-8 min-w-8 items-center justify-center rounded border border-[#E9E9E9] px-3 py-1 text-sm font-light',
                    buttonToRender.pageNumber === currentActivePageNumber
                      ? 'bg-gradient-to-b from-[#AF5BBC] to-[#543B95] font-[600] text-white'
                      : 'bg-white'
                  )}
                >
                  {buttonToRender.pageNumber}
                </div>
              </button>
            )
          })}

          <ChevronContainer
            disabled={currentActivePageNumber >= totalPageCount}
            onClick={() => updateOffsetHandle(currentOffSet + itemsPerPage)}
          >
            <span className='text-black_primary font-light'>Next</span>
            <Chevron
              height={16}
              width={16}
              className={cn(
                'rotate-180',
                currentActivePageNumber >= totalPageCount
                  ? 'text-black_primary'
                  : 'text-[#E5E6E8]'
              )}
            />
          </ChevronContainer>
        </div>
      </div>
    </div>
  )
}

const UpdateLimit = ({ limit, setLimit, totalCount, updateOffset }) => {
  const LIMIT_OPTIONS = [
    { value: 10, label: 10 },

    ...(totalCount > 25 && totalCount < 50
      ? [{ value: 25, label: 25 }]
      : totalCount > 50 && totalCount < 100
        ? [
            { value: 25, label: 25 },
            { value: 50, label: 50 }
          ]
        : totalCount > 100
          ? [
              { value: 25, label: 25 },
              { value: 50, label: 50 },
              { value: 100, label: 100 }
            ]
          : []),

    { value: totalCount, label: 'All' }
  ]

  return (
    totalCount > 10 && (
      <div className='text-gray_primary me-auto flex items-center gap-[6px] text-sm font-light'>
        <span>Showing</span>
        <SelectInput
          options={LIMIT_OPTIONS}
          value={LIMIT_OPTIONS.find((i) => i.value === limit)}
          onChange={(option) => {
            setLimit(option.value)
            updateOffset(0)
          }}
          className={'h-fit rounded-lg px-1'}
          selectClassNames={{
            control: () => '!min-h-0',
            valueContainer: () => 'text-gray_primary font-medium !px-0 !ps-1'
          }}
          selectStyles={{
            menu: (base) => ({
              ...base,
              maxHeight: 'auto',
              minWidth: '60px',
              overflow: 'auto'
            })
          }}
          menuPlacement='top'
        />

        <span>entries per view</span>
      </div>
    )
  )
}

export default GenericPagination
