import BasicSelectInput from "@/components/inputs/base/BasicSelectInput";
import AsyncPaginateSelect from "@/components/inputs/select/AsyncPaginateSelect";
import React from "react";

const FilterSelect = ({ asyncPaginate = false, ...props }) => {
  return asyncPaginate? <AsyncPaginateSelect {...props} /> : <BasicSelectInput {...props} />;
};

export default FilterSelect;
