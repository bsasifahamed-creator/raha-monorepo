
const Loader = ({ width = 24, height = 24, className }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      stroke="currentColor" // Use currentColor for stroke
      strokeWidth={0.1}
    >
      <g clipPath="url(#clip0_1313_45498)">
        <path
          d="M11.0001 21.0833C5.40842 21.0833 0.916748 16.5917 0.916748 11C0.916748 10.45 1.28341 10.0833 1.83341 10.0833C2.38341 10.0833 2.75008 10.45 2.75008 11C2.75008 15.5833 6.41675 19.25 11.0001 19.25C15.5834 19.25 19.2501 15.5833 19.2501 11C19.2501 6.41667 15.5834 2.75001 11.0001 2.75001C10.4501 2.75001 10.0834 2.38334 10.0834 1.83334C10.0834 1.28334 10.4501 0.916672 11.0001 0.916672C16.5917 0.916672 21.0834 5.40834 21.0834 11C21.0834 16.5917 16.5917 21.0833 11.0001 21.0833Z"
        />
      </g>
      <defs>
        <clipPath id="clip0_1313_45498">
          <rect width="22" height="22" fill="white" />
        </clipPath>
      </defs>
    </svg>
  )
}

export default Loader
