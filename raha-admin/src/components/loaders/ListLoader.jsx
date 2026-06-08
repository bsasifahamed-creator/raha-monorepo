import React from "react";
import { Loader } from "../Icons";
import { cn } from "@/utils/class-utils";

const ListLoader = ({ className, width = 20, height = 20 }) => {
  return (
    <Loader
      width={width}
      height={height}
      className={cn("w-5 h-5 animate-spin text-primary", className)}
    />
  );
};

export default ListLoader;
