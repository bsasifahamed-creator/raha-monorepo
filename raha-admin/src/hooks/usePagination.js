import { useState } from "react"

export const usePagination = (defaultLimit = 10, defaultOffset = 0) => {
  const [limit, setLimit] = useState(defaultLimit)
  const [offset, setOffset] = useState(defaultOffset)
  return [limit, setLimit, offset, setOffset]
}
