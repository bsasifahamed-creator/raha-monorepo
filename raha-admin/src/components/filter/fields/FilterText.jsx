import React from "react";

const FilterText = ({
  type,
  name,
  placeholder,
  disabled = false,
  onChange = () => {},
  value,
}) => {
  return (
    <input
      id={name}
      disabled={disabled}
      type={type}
      name={name}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="outline-none w-full bg-transparent text-xs placeholder:text-placeholder_text"
    />
  );
};

export default FilterText;
