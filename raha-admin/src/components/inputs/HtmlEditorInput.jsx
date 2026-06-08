import htmlEditorIcons from '@/constants/htmlEditor/htmlEditorIcons'
import dynamic from 'next/dynamic'
import React, { useState, useMemo, useRef, useEffect } from 'react'
import 'react-quill-new/dist/quill.snow.css'
import ContentLoader from '../loaders/ContentLoader'

const ReactQuill = dynamic(
  async () => {
    const { default: RQ } = await import('react-quill-new')
    const Quill = await import('quill')
    const icons = Quill.default.import('ui/icons')
    icons['undo'] = htmlEditorIcons.undo
    icons['redo'] = htmlEditorIcons.redo
    icons['strike'] = htmlEditorIcons.strike
    icons['bold'] = htmlEditorIcons.bold
    icons['italic'] = htmlEditorIcons.italic
    icons['underline'] = htmlEditorIcons.underline
    icons['list']['ordered'] = htmlEditorIcons.ordered
    icons['list']['bullet'] = htmlEditorIcons.bullet
    // icons["bullet"] = htmlEditorIcons.bullet;

    return RQ
  },
  {
    ssr: false,
    loading: () => <ContentLoader className={'w-full justify-center items-center'} loadingText='' />
  }
)

export default function HtmlEditorInput({
  className = '',
  label = '',
  placeholder = '',
  initialValue = '',
  onChange = () => {}
}) {
  const [value, setValue] = useState(initialValue)
  const quillRef = useRef(null)

  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          // [{ header: [1, 2, false] }],
          [
            'undo',
            'redo',
            { header: [1, 2, 3, false] },
            'strike',
            'bold',
            'italic',
            'underline',
             { color: [] },
            { background: [] }, 
            { list: 'bullet' },
            { list: 'ordered' }
          ]
        ],
        handlers: {
          undo: () => {
            quillRef.current?.editor?.getModule('history')?.undo()
          },
          redo: () => {
            quillRef.current?.editor?.getModule('history')?.redo()
          }
        }
      },
      history: {
        delay: 500,
        maxStack: 100,
        userOnly: true
      }
    }),
    []
  )

  // Corrected formats array
  const formats = [
    'header',
    'bold',
    'italic',
    'underline',
    'strike',
    'list' // Only 'list' is needed as the format
  ]
  useEffect(() => {
    onChange(value)
  }, [value])
  return (
    <div
      className={`flex flex-col gap-1 w-full col-span-2 flex-wrap ${className}`}
    >
      <span className="text-neutral600 font-medium text-xs">{label}</span>
      <div className="shadow-[0px_1px_3px_rgba(25,33,61,0.1)] bg-white flex gap-2 rounded-lg border border-[#F0F2F5] flex-wrap items-center">
        <ReactQuill
          ref={quillRef}
          value={value}
          onChange={setValue}
          modules={modules}
          //   formats={formats}
          theme="snow"
          className="w-full border-none shadow-none h-full"
          bounds={'.ql-container'}
          placeholder={placeholder}
        />
      </div>
    </div>
  )
}
