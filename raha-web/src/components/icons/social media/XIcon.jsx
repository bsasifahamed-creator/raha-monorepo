const XIcon = ({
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
    <g clipPath="url(#clip0_6_12492)">
      <path
        d="M21.3529 15.2435L34.4665 0H31.359L19.9724 13.2358L10.878 0H0.388672L14.1412 20.0148L0.388672 36H3.49636L15.5209 22.0226L25.1252 36H35.6146L21.3521 15.2435H21.3529ZM17.0965 20.1911L15.703 18.1981L4.6161 2.33941H9.38933L18.3366 15.1379L19.73 17.1309L31.3605 33.767H26.5872L17.0965 20.1919V20.1911Z"
        fill={color}
      />
    </g>
    <defs>
      <clipPath id="clip0_6_12492">
        <rect width="36" height="36" fill={color} />
      </clipPath>
    </defs>
  </svg>
)

export default XIcon
