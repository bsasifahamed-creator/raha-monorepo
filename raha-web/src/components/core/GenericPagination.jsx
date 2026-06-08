import { useEffect, useMemo } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

import { Button } from '../ui/button'
import { formatWithCommas } from '@/utils/formatWithCommas'

const GenericPagination = ({
  totalItems = 0,
  itemsPerPage,
  currentOffSet,
  updateOffsetHandle
}) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const page = Number(searchParams.get('page')) || 1
  const totalPageCount = Math.ceil(totalItems / itemsPerPage)
  const currentActivePageNumber = Math.ceil(currentOffSet / itemsPerPage) + 1

  useEffect(() => {
    if (page !== currentActivePageNumber) {
      const params = new URLSearchParams(searchParams.toString())
      params.set('page', currentActivePageNumber.toString())
      router.replace(`${pathname}?${params.toString()}`)
    }
  }, [currentActivePageNumber, page, pathname, router, searchParams])

  const buttonsToRender = useMemo(() => {
    const isFixedPageNumbers = totalPageCount <= 4
    const isPageNumberOnRelativeMiddle =
      currentActivePageNumber - 1 >= 2 &&
      totalPageCount - currentActivePageNumber > 1

    const initialButtons = [
      ...Array(
        isFixedPageNumbers
          ? totalPageCount
          : isPageNumberOnRelativeMiddle
            ? 1
            : 2
      )
    ].map((_, index) => ({
      navButton: false,
      isLeft: false,
      pageNumber: index + 1,
      disabled: currentActivePageNumber === index + 1
    }))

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
        {
          navButton: false,
          isLeft: false,
          pageNumber: currentActivePageNumber,
          disabled: false
        },
        { navButton: false, isLeft: false, pageNumber: '...', disabled: true }
      )
    }

    initialButtons.push(
      ...(isFixedPageNumbers
        ? []
        : isPageNumberOnRelativeMiddle
          ? [0]
          : [1, 0]
      ).map((difference) => ({
        navButton: false,
        isLeft: false,
        pageNumber: totalPageCount - difference,
        disabled: 0
      }))
    )

    return initialButtons
  }, [currentActivePageNumber, totalPageCount])

  return (
    <div className='flex flex-wrap items-center justify-center gap-[6px] text-sm font-normal transition-all'>
      {/* Back Button */}
      <Button
        variant='outline'
        className='flex h-[33px] cursor-pointer items-center gap-1 border-[#424242] bg-transparent text-white hover:bg-transparent hover:text-white'
        disabled={currentActivePageNumber <= 1}
        onClick={() => updateOffsetHandle(currentOffSet - itemsPerPage)}
      >
        <svg
          width='16'
          height='16'
          viewBox='0 0 16 16'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            fillRule='evenodd'
            clipRule='evenodd'
            d='M10.2309 4.18414C10.4606 4.423 10.4532 4.80282 10.2143 5.0325L7.0641 8L10.2143 10.9675C10.4532 11.1972 10.4606 11.577 10.2309 11.8159C10.0013 12.0547 9.62143 12.0622 9.38257 11.8325L5.78257 8.4325C5.66492 8.31938 5.59844 8.16321 5.59844 8C5.59844 7.83679 5.66492 7.68062 5.78257 7.5675L9.38257 4.1675C9.62143 3.93782 10.0013 3.94527 10.2309 4.18414Z'
            fill='white'
          />
        </svg>
        <span className='mr-1 mb-0.5'>Back</span>
      </Button>

      {/* Page Buttons */}
      <div className='hidden items-center gap-1.5 sm:flex'>
        {buttonsToRender.map((buttonToRender, index) => (
          <button
            key={index}
            onClick={() => {
              if (
                !buttonToRender.disabled &&
                typeof buttonToRender.pageNumber === 'number'
              ) {
                updateOffsetHandle(
                  (buttonToRender.pageNumber - 1) * itemsPerPage
                )
              }
            }}
            disabled={buttonToRender.disabled}
          >
            <div
              className={`h-[33px] min-w-[33px] px-3 ${
                buttonToRender.pageNumber === currentActivePageNumber
                  ? 'bg-[linear-gradient(to_bottom,#AF5BBC,#543B95)] text-white'
                  : 'hover:bg-neutral200 bg-transparent transition'
              } flex cursor-pointer items-center justify-center rounded-[4px] border border-[#424242]`}
            >
              <span
                className={`font-cygre-semibold ${
                  buttonToRender.pageNumber === currentActivePageNumber
                    ? 'text-white'
                    : ''
                }`}
              >
                {typeof buttonToRender.pageNumber === 'string'
                  ? buttonToRender.pageNumber
                  : formatWithCommas(buttonToRender.pageNumber)}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Next Button */}
      <Button
        variant='outline'
        className='flex cursor-pointer items-center gap-1 border-[#424242] bg-transparent text-white hover:bg-transparent hover:text-white'
        disabled={currentActivePageNumber >= totalPageCount}
        onClick={() => updateOffsetHandle(currentOffSet + itemsPerPage)}
      >
        <span className='mb-0.5 ml-1'>Next</span>
        <svg
          width='16'
          height='16'
          viewBox='0 0 16 16'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            fillRule='evenodd'
            clipRule='evenodd'
            d='M5.76906 11.8159C5.53939 11.577 5.54683 11.1972 5.7857 10.9675L8.9359 8L5.7857 5.0325C5.54683 4.80282 5.53939 4.423 5.76906 4.18413C5.99874 3.94527 6.37857 3.93782 6.61743 4.1675L10.2174 7.5675C10.3351 7.68062 10.4016 7.83679 10.4016 8C10.4016 8.16321 10.3351 8.31938 10.2174 8.4325L6.61743 11.8325C6.37857 12.0622 5.99874 12.0547 5.76906 11.8159Z'
            fill='white'
          />
        </svg>
      </Button>
    </div>
  )
}

export default GenericPagination
