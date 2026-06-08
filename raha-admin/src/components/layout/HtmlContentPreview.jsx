import React from 'react'

export default function HtmlContentPreview({content, className}) {
  return (
    <div className='' dangerouslySetInnerHTML={{ __html: content }}>
    </div>
  )
}
