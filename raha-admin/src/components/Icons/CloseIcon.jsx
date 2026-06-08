const CloseIcon = ({ height = 24, width = 24, className,onClick, ...props }) => {
  return (
    <svg
    onClick={onClick}
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      stroke="currentColor" // Use currentColor for stroke
      strokeWidth={0.1}
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3.75037 13.1898C3.45749 13.4827 3.45754 13.9576 3.75046 14.2504C4.04338 14.5433 4.51825 14.5433 4.81111 14.2504L9.00004 10.0607L13.1893 14.25C13.4822 14.5429 13.9571 14.5429 14.25 14.25C14.5428 13.9571 14.5428 13.4822 14.25 13.1893L10.0606 8.99999L14.2497 4.81021C14.5425 4.51729 14.5425 4.04242 14.2495 3.74955C13.9566 3.45668 13.4817 3.45672 13.1889 3.74964L8.99989 7.93934L4.8106 3.75C4.51771 3.45711 4.04284 3.45711 3.74995 3.75C3.45705 4.0429 3.45705 4.51777 3.74995 4.81067L7.93939 9.00007L3.75037 13.1898Z"
        fill="white"
      />
    </svg>
  );
};
export default CloseIcon;
