const CrossIcon = ({
  height = 18,
  width = 18,
  className,
  color='currentColor',
  ...otherAttributes
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...otherAttributes}
    >
      <path
        d="M7.75732 7.75732L16.2426 16.2426"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.75739 16.2426L16.2427 7.75732"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
export default CrossIcon
