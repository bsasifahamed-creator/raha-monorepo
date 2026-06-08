import React, { useMemo } from "react";
import InputWrapper from "./InputWrapper";
import BasicSelectInput from "./base/BasicSelectInput";
import AsyncPaginateSelect from "./select/AsyncPaginateSelect";
import { cn } from "@/utils/class-utils";
import PlaceSelector from "./select/PlaceSelector";
// import FilterSelect from "../filter/fields/FilterSelect";

export default function SelectField({
  name,
  label,
  placeholder,
  onChange,
  value,
  isLoading,
  options,
  asyncPaginate=false,
  placeSelector=false,
  ...props
}) {
  // console.log('placeSelector', placeSelector)
  const SelectComponent = useMemo(()=>asyncPaginate?AsyncPaginateSelect:placeSelector?PlaceSelector:BasicSelectInput)
  return (
    <div>
       {label && (
        <label
          htmlFor={ name}
          className="text-[12px] font-medium text-[#666F8D]"
        >
          {label}
        </label>
      )}
  
    <InputWrapper className={cn("px-3 py-1.5", props.inputWrapperClassName)}>
      <SelectComponent
        name={name}
        placeholder={placeholder}
        onChange={onChange}
        value={value}
        isLoading={isLoading}
        options={options}
        className="w-full"
        indicatorSize={16}
        {...props}
      />
    </InputWrapper>
      </div>
  );
}
