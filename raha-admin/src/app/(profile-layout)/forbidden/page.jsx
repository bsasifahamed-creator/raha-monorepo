import Image from "next/image";
import React from "react";

const Forbidden = () => {
  return (
    <div className="grow h-full flex flex-col gap-6 justify-center items-center">
      <Image
        src={"/icons/file/not-allowed-icon.svg"}
        width={110}
        height={110}
        alt="not-allowed-icon"
      />
      <div className="text-[#636682] text-center">
        <div className="text-lg ">Oops! Access Denied.</div>
        <div className="text-base">
          <span className="text-[#D14825] font-medium">Error 403. </span>
          You don’t have permission to access this page.
        </div>
      </div>
    </div>
  );
};

export default Forbidden;
