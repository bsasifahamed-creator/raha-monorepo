const MinusIcon = ({
  onClick,
  height = 24,
  width = 24,
  className,
  ...props
}) => {
  return (
    <svg
      onClick={onClick}
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      stroke="currentColor" // Use currentColor for stroke
      {...props}
    >
      <path d="M20 12L4 12" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
export default MinusIcon
