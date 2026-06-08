import React from 'react'

export default function UpDownArrow({
  height = 24,
  width = 24,
  className,
  ...otherAttributes
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      stroke='currentColor'
      className={className}
      {...otherAttributes}
    >
      <path
        d="M10.65 6.71997L6.92993 3L3.20996 6.71997"
        // stroke="#BCBCBC"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.92969 21V3"
        // stroke="#BCBCBC"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.75 17.2803L17.47 21.0002L21.19 17.2803"
        // stroke="#BCBCBC"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.4697 3V21"
        // stroke="#BCBCBC"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
