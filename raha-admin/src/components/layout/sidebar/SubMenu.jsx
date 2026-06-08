"use client";
import { cn } from "@/utils/class-utils";
import { useState } from "react";

const SubMenu = ({}) => {
  const [isOpen, setIsOpen] = useState(false);
  return <div>SubMenu</div>;
};

export const SubMenuTrigger = ({ children, onClick, className }) => {
  return (
    <button className={cn("cursor-pointer", className)} onClick={onClick}>
      {children}
    </button>
  );
};

export default SubMenu;
