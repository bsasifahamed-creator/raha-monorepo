const Sidebar = ({
  height = 24,
  width = 24,
  className,
  ...otherAttributes
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...otherAttributes}
    >
      <path
        d="M8.83407 2.16892V21.8482M1.79999 4.61377C1.79999 3.05975 3.05977 1.79997 4.61378 1.79997H19.3862C20.9403 1.79997 22.2 3.05975 22.2 4.61377V19.3862C22.2 20.9402 20.9403 22.2 19.3862 22.2H4.61378C3.05977 22.2 1.79999 20.9402 1.79999 19.3862V4.61377Z"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
export default Sidebar;
