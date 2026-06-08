const CategoryChip = ({ text, className = "", onClick, ...rest }) => {
  return (
    <span
      onClick={onClick}
      className={`bg-[#F2F1F4] font-normal text-xs rounded-[6px] p-1 text-primary cursor-pointer ${className}`}
      {...rest}
    >
      {text}
    </span>
  );
};

export default CategoryChip;
