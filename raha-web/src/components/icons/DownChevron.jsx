const DownChevron = ({
  width = 24,
  height = 24,
  className = "",
  color = "currentColor",
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M17.5 9.5L12 15L6.5 9.5"
      stroke={color}
      strokeOpacity="1"
      strokeWidth="2"
      strokeLinecap="square"
    />
  </svg>
);

export default DownChevron;
