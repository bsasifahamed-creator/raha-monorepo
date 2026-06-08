'use client'

import { useRef, useCallback, useState, useEffect } from 'react'
import DOMPurify from 'dompurify'
import Link from '@tiptap/extension-link'
import Image from '@tiptap/extension-image'
import StarterKit from '@tiptap/starter-kit'
import FontSize from 'tiptap-extension-font-size'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import { TextStyle } from '@tiptap/extension-text-style'
import { useEditor, EditorContent } from '@tiptap/react'
import FontSizeSelect from '../inputs/select/FontSizeSelect'

import {
  BoldIcon,
  BulletListIcon,
  ItalicIcon,
  OrderedListIcon,
  StrikeThroughIcon,
  TextAlignCenterIcon,
  TextAlignLeftIcon,
  TextAlignRightIcon,
  UnderlineIcon
} from '../Icons/icons'

// Helper function to get button class based on active state
const getButtonClass = (isActive) => {
  return `p-1 rounded cursor-pointer transition-colors ${isActive ? 'bg-primary text-white' : 'hover:bg-[#e0e0e0]'}`
}

const Toolbar = ({ editor }) => {
  const fileInputRef = useRef(null)
  const [showLinkInput, setShowLinkInput] = useState(false)
  const [linkUrl, setLinkUrl] = useState('')
  const [_, setForceUpdate] = useState(0)

  // Force re-render on selection update to keep toolbar in sync with editor state
  useEffect(() => {
    if (!editor) return
    const handler = () => setForceUpdate((s) => s + 1)
    editor.on('selectionUpdate', handler)
    editor.on('transaction', handler)
    return () => {
      editor.off('selectionUpdate', handler)
      editor.off('transaction', handler)
    }
  }, [editor])

  const handleImageUpload = useCallback(
    (event) => {
      const file = event.target.files?.[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
          const base64 = e.target?.result
          if (base64 && editor) {
            editor.chain().focus().setImage({ src: base64 }).run()
          }
        }
        reader.readAsDataURL(file)
      }
      // Reset the input so the same file can be selected again
      event.target.value = ''
    },
    [editor]
  )

  const handleLinkClick = useCallback(() => {
    const isActive = editor.isActive('link')
    if (isActive) {
      editor.chain().focus().unsetLink().run()
    } else {
      const previousUrl = editor.getAttributes('link').href || ''
      setLinkUrl(previousUrl)
      setShowLinkInput(true)
    }
  }, [editor])

  const setLink = () => {
    if (linkUrl) {
      editor
        .chain()
        .focus()
        .extendMarkRange('link')
        .setLink({ href: linkUrl })
        .run()
    }
    setShowLinkInput(false)
    setLinkUrl('')
  }

  const toggleTextAlign = (alignment) => {
    if (editor.isActive({ textAlign: alignment })) {
      editor.chain().focus().unsetTextAlign().run()
    } else {
      editor.chain().focus().setTextAlign(alignment).run()
    }
  }

  const toggleList = (type) => {
    const { from, to, empty } = editor.state.selection
    let chain = editor.chain().focus()

    // Exclude the next block when selection ends exactly at its start.
    if (!empty && to > from) {
      const $to = editor.state.doc.resolve(to)
      if ($to.parentOffset === 0) {
        chain = chain.setTextSelection({ from, to: to - 1 })
      }
    }

    if (type === 'ordered') {
      chain.toggleOrderedList().run()
      return
    }

    chain.toggleBulletList().run()
  }

  const setFontSize = (size) => {
    editor.chain().focus().setFontSize(size).run()
  }

  return (
    <div className='relative flex flex-wrap items-center gap-1 bg-[#F2F3F3] p-2'>
      {/* Hidden file input for image upload */}
      <input
        type='file'
        ref={fileInputRef}
        onChange={handleImageUpload}
        accept='image/*'
        className='hidden'
      />

      {/* Link Input Popup */}
      {showLinkInput && (
        <div className='absolute top-full left-0 z-50 mt-1 flex items-center gap-2 rounded-lg border border-gray-200 bg-white p-2 shadow-lg'>
          <input
            type='text'
            className='focus:border-primary rounded border border-gray-300 px-2 py-1 text-sm outline-none'
            placeholder='Enter URL'
            value={linkUrl}
            autoFocus
            onChange={(e) => setLinkUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setLink()
              if (e.key === 'Escape') setShowLinkInput(false)
            }}
          />
          <button
            onClick={setLink}
            className='rounded bg-[#686868] px-3 py-1 text-sm text-white transition-colors hover:bg-black'
          >
            Apply
          </button>
          <button
            onClick={() => setShowLinkInput(false)}
            className='text-xs text-gray-500 hover:text-red-500'
          >
            Cancel
          </button>
        </div>
      )}

      {/* Font size */}
      <div className='relative'>
        <FontSizeSelect
          value={editor.getAttributes('textStyle')?.fontSize || '16px'}
          onChange={(size) => setFontSize(size)}
        />
      </div>
      <div className='mx-1 h-6 w-[1px] bg-[#000000]/10' />

      {/* Heading buttons */}
      <div className='flex gap-1 text-sm font-medium'>
        <button
          type='button'
          className={getButtonClass(editor.isActive('heading', { level: 1 }))}
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 1 }).run()
          }
        >
          H1
        </button>

        <button
          type='button'
          className={getButtonClass(editor.isActive('heading', { level: 2 }))}
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
        >
          H2
        </button>

        <button
          type='button'
          className={getButtonClass(editor.isActive('heading', { level: 3 }))}
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
        >
          H3
        </button>
      </div>

      <div className='mx-1 h-6 w-[1px] bg-[#000000]/10' />

      {/* Text formatting */}
      <button
        type='button'
        className={getButtonClass(editor.isActive('bold'))}
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        <BoldIcon />
      </button>

      <button
        type='button'
        className={getButtonClass(editor.isActive('italic'))}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        <ItalicIcon />
      </button>

      <button
        type='button'
        className={getButtonClass(editor.isActive('underline'))}
        onClick={() => editor.chain().focus().toggleUnderline().run()}
      >
        <UnderlineIcon />
      </button>

      <button
        type='button'
        className={getButtonClass(editor.isActive('strike'))}
        onClick={() => editor.chain().focus().toggleStrike().run()}
      >
        <StrikeThroughIcon />
      </button>

      <div className='mx-1 h-6 w-[1px] bg-[#000000]/10' />

      {/* Text alignment */}
      <button
        type='button'
        className={getButtonClass(editor.isActive({ textAlign: 'left' }))}
        onClick={() => toggleTextAlign('left')}
      >
        <TextAlignLeftIcon />
      </button>

      <button
        type='button'
        className={getButtonClass(editor.isActive({ textAlign: 'center' }))}
        onClick={() => toggleTextAlign('center')}
      >
        <TextAlignCenterIcon />
      </button>

      <button
        type='button'
        className={getButtonClass(editor.isActive({ textAlign: 'right' }))}
        onClick={() => toggleTextAlign('right')}
      >
        <TextAlignRightIcon />
      </button>

      <div className='mx-1 h-6 w-[1px] bg-[#000000]/10' />

      {/* Lists */}
      <button
        type='button'
        className={getButtonClass(editor.isActive('orderedList'))}
        onClick={() => toggleList('ordered')}
      >
        <OrderedListIcon />
      </button>

      <button
        type='button'
        className={getButtonClass(editor.isActive('bulletList'))}
        onClick={() => toggleList('bullet')}
      >
        <BulletListIcon />
      </button>
    </div>
  )
}

export default function TextEditor({
  content,
  onChange,
  disabled = false,
  className = ''
}) {
  const [isInitialized, setIsInitialized] = useState(false)

  const editor = useEditor({
    editable: !disabled,
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Underline,
      Image.configure({
        allowBase64: true
      }),
      TextStyle,
      FontSize.configure({
        types: ['textStyle']
      }),
      Link.configure({ openOnClick: false }),
      TextAlign.configure({ types: ['heading', 'paragraph'] })
    ],
    // content, // Removed to let useEffect handle synchronization
    onUpdate({ editor: data }) {
      const cleanHTML = DOMPurify.sanitize(data.getHTML())
      onChange?.(cleanHTML)
    },
    onCreate() {
      setIsInitialized(true)
    }
  })

  // Update editor content when content prop changes
  useEffect(() => {
    if (editor && content !== undefined) {
      const currentContent = editor.getHTML()

      // Compare current editor content with the prop
      if (currentContent !== content) {
        // If content is empty string and editor has <p></p>, they are semantically equivalent in Tiptap
        if (content === '' && currentContent === '<p></p>') {
          return
        }

        // Use commands.setContent to update content
        const sanitizedContent = DOMPurify.sanitize(content)
        editor.commands.setContent(sanitizedContent)
      }
    }
  }, [content, editor])

  useEffect(() => {
    if (editor) {
      editor.setEditable(!disabled)
    }
  }, [disabled, editor])

  if (!editor) {
    return null
  }

  return (
    <div
      className={`flex h-full min-h-[200px] grow flex-col overflow-hidden rounded-xl border border-[#F0F2F5] shadow-[0px_1px_3px_rgba(25,33,61,0.1)] ${className}`}
    >
      <div
        className={`relative z-10 ${disabled ? 'pointer-events-none opacity-50' : ''}`}
      >
        <Toolbar editor={editor} />
      </div>

      <div className='relative z-0 flex-1 overflow-y-auto'>
        <div
          onClick={() => editor.commands.focus()}
          className='h-full cursor-text'
        >
          <EditorContent
            editor={editor}
            className='h-full bg-white p-4 text-sm [&_.ProseMirror]:h-full [&_.ProseMirror]:min-h-full [&_.ProseMirror]:outline-none'
          />
        </div>
      </div>
    </div>
  )
}
