const BackArrow = ({
  height = 14,
  width = 14,
  className,
  ...otherAttributes
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 14 14'
      fill='currentColor'
      xmlns='http://www.w3.org/2000/svg'
      {...otherAttributes}
    >
      <path
        d='M6.78464 11.8059L1.75 7.00011M1.75 7.00011L6.78464 2.19434M1.75 7.00011L12.25 7.0001'
        stroke='#666F8D'
        strokeWidth='1.2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}
export default BackArrow
