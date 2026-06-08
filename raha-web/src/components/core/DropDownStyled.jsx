"use client";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import DownChevron from "../icons/DownChevron";

export default function DropDownStyled({ label = "Login", items = [] }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="cursor-pointer outline-none">
        <div className="flex items-center gap-0.5">
          <span className="font-cygre-medium text-base text-white/70">
            {label}
          </span>
          <DownChevron className="text-white/30" />
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="bg-white/25 backdrop-blur-xl border-white/20 font-cygre-semibold text-white/60">
        {items.map((item, index) => (
          <DropdownMenuItem key={index} onClick={item.onClick}>
            {item.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
