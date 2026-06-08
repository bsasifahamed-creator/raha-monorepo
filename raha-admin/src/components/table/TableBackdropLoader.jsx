import React from "react";
import ListLoader from "../loaders/ListLoader";

const TableBackdropLoader = (
  { columnsLength = 1, loadingText='' }) => {
  // alert(loadingText)
  return (
    <tr
      onClick={(e) => e.stopPropagation()}
      className="absolute top-0 right-0 w-full h-full rounded-lg backdrop-blur-[1px] cursor-not-allowed"
    >
      <td
        colSpan={columnsLength}
        className="w-full h-full flex items-center justify-center"
      >
        {/* <DashedCircularLoader
          width={30}
          height={30}
          className={"animate-spin text-[#FEFEFE]"}
        /> */}
        <ListLoader loadingText={loadingText} />
      </td>
    </tr>
  );
};

export default TableBackdropLoader;
