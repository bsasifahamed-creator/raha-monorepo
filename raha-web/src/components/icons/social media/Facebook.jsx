const Facebook = ({
  width = 24,
  height = 24,
  className = '',
  color = 'currentColor'
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 36 36"
    fill="none"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <g clipPath="url(#clip0_6_12485)">
      <path
        d="M20.7872 36V19.5799H26.2965L27.1231 13.1788H20.7872V9.09265C20.7872 7.23996 21.2995 5.97738 23.9593 5.97738L27.3461 5.97598V0.250614C26.7604 0.174502 24.7499 0 22.4099 0C17.5236 0 14.1784 2.98254 14.1784 8.45869V13.1788H8.65234V19.5799H14.1784V36H20.7872Z"
        fill={color}
      />
    </g>
    <defs>
      <clipPath id="clip0_6_12485">
        <rect width="36" height="36" fill={color} />
      </clipPath>
    </defs>
  </svg>
)

export default Facebook
