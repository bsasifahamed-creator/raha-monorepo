import { failedToast, successToast } from "@/methods/toastHelper"
import dynamic from "next/dynamic"
import Link from "next/link"

const CopyIcon = dynamic(() => import("../Icons/CopyIcon"), {
  ssr: false
})

const TextWithCopy = ({ text, className = "", isLink = false, href }) => {
  return (
    <div className="flex gap-1 w-fit items-center hover:text-secondary cursor-pointer">
      {isLink ? (
        <Link
          className={className}
          href={href}
          rel="noreferrer"
          target="_blank"
        >
          {text}
        </Link>
      ) : (
        <span className={className}>{text}</span>
      )}
      {text && (
        <CopyIcon
          className="group-hover:visible invisible"
          onClick={(e) => {
            e.stopPropagation()
            if (navigator.clipboard) {
              navigator.clipboard.writeText(text)
              successToast("Copied To Clipboard")
            }
            else{
              failedToast("Clipboard not available")
            }
          }}
        />
      )}
    </div>
  )
}

export default TextWithCopy
