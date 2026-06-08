const Tick = ({ height = 24, width = 24, className, ...otherAttributes }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      stroke="currentColor"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...otherAttributes}
    >
      <path
        d="M3 13.5882L7.76471 18.8824L21 5.11765"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export default Tick;
