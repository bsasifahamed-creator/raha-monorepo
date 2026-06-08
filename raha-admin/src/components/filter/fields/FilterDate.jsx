import BaseDateField from "@/components/inputs/base/BaseDateField";
import React from "react";

const FilterDate = ({ ...props }) => {
  return <BaseDateField dateFormat="dd/MM/YY" className="pe-4 truncate" {...props} />;
};

export default FilterDate;
