
import { cn } from "@/utils/class-utils";
import React from "react";

export default function InputWrapper({children, className, haveAppendIcon = false, havePrependIcon = false}) {
  return (
    <div
      className={cn(
        ` bg-white border text-primary_text text-xs border-[#F0F2F5] shadow-[0px_1px_3px_0px_rgba(25,33,61,0.1)] flex gap-2 rounded-lg`,
        havePrependIcon && "ps-1.5",
        haveAppendIcon && "pe-1.5",
        className,
      )}
    >{children}</div>
  );
}
