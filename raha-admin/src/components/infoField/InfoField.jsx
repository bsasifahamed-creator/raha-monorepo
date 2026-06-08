import { DocumentDownload, Eye } from "../Icons"

const InfoField = ({ 
  label, 
  value, 
  showIcons = false, 
 
}) => {
  return (
    <div className="flex items-center justify-between p-2.5 border border-[#F0F2F5] shadow-[0px_1px_3px_0px_rgba(25,33,61,0.1)] rounded-lg px-3 py-2 bg-white text-sm">
      <span className="text-[14px] font-normal text-third_text">{label}</span>
      <div className="flex items-center gap-2">
        {showIcons ? (
          <>
            <button
              className="cursor-pointer"             
            >
              <Eye />
            </button>
            <button
         className="cursor-pointer"
            >
              <DocumentDownload />
            </button>
          </>
        ) : (
          <span className="text-primary_text text-[14px] font-semibold">
            {value}
          </span>
        )}
      </div>
    </div>
  )
}

export default InfoField
