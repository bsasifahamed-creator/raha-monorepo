const Dashboard = ({
  height = 20,
  width = 20,
  className,
  ...otherAttributes
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox='0 0 20 20'
      fill='currentColor'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
      {...otherAttributes}
    >
      <path
        opacity='0.4'
        d='M17.3583 6.67498L11.9 2.30831C10.8333 1.45831 9.16667 1.44997 8.10833 2.29997L2.65 6.67498C1.86667 7.29998 1.39167 8.54997 1.55833 9.53331L2.60833 15.8166C2.85 17.225 4.15833 18.3333 5.58333 18.3333H14.4167C15.825 18.3333 17.1583 17.2 17.4 15.8083L18.45 9.52497C18.6 8.54997 18.125 7.29998 17.3583 6.67498Z'
        fill='currentColor'
      />
      <path
        d='M10 15.625C9.65833 15.625 9.375 15.3417 9.375 15V12.5C9.375 12.1583 9.65833 11.875 10 11.875C10.3417 11.875 10.625 12.1583 10.625 12.5V15C10.625 15.3417 10.3417 15.625 10 15.625Z'
        fill='currentColor'
      />
    </svg>
  )
}

export default Dashboard
