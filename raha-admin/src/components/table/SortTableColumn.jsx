import Image from "next/image";
import { useState } from "react";
import { UpDownArrow } from "../Icons";

const SortTableColumn = ({ children, onClick = () => {} }) => {
  // const [upActivity, toggleUpActivity] = useState(false);
  return (
    // <div
    //   className="flex items-center cursor-pointer"
    //   onClick={() => toggleUpActivity(!upActivity)}
    // >
    //   {children}
    //   <span
    //     role="button"
    //     onClick={() => {
    //       onClick(!upActivity);
    //       toggleUpActivity(!upActivity);
    //     }}
    //   >
    //     {upActivity ? (
    //       <Image
    //         src="/icons/sort-up.svg"
    //         alt="Sort Up"
    //         width={6}
    //         height={3}
    //         className="w-2.5 h-4 text-gray-500 ml-2"
    //       />
    //     ) : (
    //       <Image
    //         src="/icons/sort-down.svg"
    //         alt="Sort Down"
    //         width={6}
    //         height={3}
    //         className="w-2.5 h-4 text-gray-500 ml-2"
    //       />
    //     )}
    //   </span>
    // </div>
    <div
      className="flex items-center cursor-pointer"
      // onClick={() => toggleUpActivity(!upActivity)}
    >
      {children}
      <span
        className="pl-2"
        role="button"
        onClick={() => {
          onClick()
        }}
      >
        <UpDownArrow width={12} height={12} className={'text-[#BCBCBC]'} />
      </span>
    </div>
  );
};

export default SortTableColumn;
