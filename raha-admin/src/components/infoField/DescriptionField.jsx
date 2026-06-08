'use client'

import DOMPurify from 'dompurify'

const DescriptionField = ({ label, value }) => {
  const sanitizedContent = DOMPurify.sanitize(value)

  return (
    <div className='flex w-full flex-col rounded-lg border border-[#F0F2F5] bg-white p-2.5 shadow-[0px_1px_3px_0px_rgba(25,33,61,0.1)]'>
      <span className='text-primary_text text-sm font-semibold'>{label}</span>
      <div
        className='editor-content'
        dangerouslySetInnerHTML={{ __html: sanitizedContent }}
      />
    </div>
  )
}

export default DescriptionField
