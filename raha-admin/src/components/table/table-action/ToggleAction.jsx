"use client"
// import Tooltip from "@/components/tooltip/Tooltip"
import { useEffect, useState } from "react"

const ToggleAction = ({
  initialIsChecked = false,
  size = "md",
  onClick = () => {},
  disabled,
  isHidden = false
}) => {
  const [isChecked, setIsChecked] = useState(initialIsChecked)

  useEffect(() => {
    setIsChecked(initialIsChecked)
  }, [initialIsChecked])

  const handleCheckboxChange = (e) => {
    e.stopPropagation()
    const newCheckedState = !isChecked
    setIsChecked(newCheckedState)
    onClick(newCheckedState, e, setIsChecked)
  }
  return (
    !isHidden && (
      // <Tooltip title="Status Change">
        <label
          className="flex cursor-pointer select-none items-center"
          onClick={(e) => {
            e.stopPropagation()
          }}
        >
          <div className="relative">
            <input
              disabled={disabled}
              type="checkbox"
              checked={isChecked}
              onChange={handleCheckboxChange}
              className="sr-only"
            />
            <div
              className={`block
             rounded-full transition-transform duration-500 ${
               isChecked ? `bg-gradient-to-r from-[#AF5BBC] to-[#543B95]` : `bg-[#E0E2E4]`
             } w-[34px] h-5`}
            >
              <div
                className={`absolute mx-[3px] my-[3px] flex bg-white h-[14px] w-[14px] items-center justify-center rounded-full ${
                  isChecked ? `translate-x-full ` : ``
                }`}
              />
            </div>
          </div>
        </label>
      // </Tooltip>
    )
  )
}

export default ToggleAction
