import { useEffect, useState } from 'react'

export const usePagination = ({
  page = 1,
  defaultLimit = 10,
  defaultOffset = 0
} = {}) => {
  const initialOffset = ((parseInt(page, 10) || 1) - 1) * defaultLimit
  const [limit, setLimit] = useState(defaultLimit)
  const [offset, setOffset] = useState(defaultOffset || initialOffset)

  useEffect(() => {
    if (parseInt(page, 10) === 1) {
      setLimit(defaultLimit)
      setOffset(defaultOffset)
    }
  }, [page, defaultLimit, defaultOffset, limit])

  return [limit, setLimit, offset, setOffset]
}
