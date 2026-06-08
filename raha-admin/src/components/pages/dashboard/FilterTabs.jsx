import { cn } from "@/utils/class-utils";
import { useState } from "react";

const FilterTabs = ({ tabLabels, getSelectedTabKey, className }) => {
  const [tabKey, setTabKey] = useState(0);
  return (
    <div
      className={cn(
        "flex w-fit rounded-[37px] border border-[#E5E5E5] bg-[#F9F4FF] p-0.5",
        className
      )}
    >
      {tabLabels.map((name, index) => {
        return (
          <div
            onClick={() => {
              setTabKey(index);
              getSelectedTabKey(name);
            }}
            className={`${
              index === tabKey ? "bg-primary text-white " : "text-primary_text"
            }  cursor-pointer rounded-[23px] font-medium px-4 py-1 text-sm' `}
            key={index}
          >
            <span>{name}</span>
          </div>
        );
      })}
    </div>
  );
};
export default FilterTabs;
