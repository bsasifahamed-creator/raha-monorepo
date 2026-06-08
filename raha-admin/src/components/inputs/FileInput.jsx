import { cn } from '@/utils/class-utils'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { CloseCircle, RedClose, UploadIcon } from '../Icons'
// import { isImageFile } from "@/utils/fileUtils";
// import Tooltip, { TOOLTIP_SIDES } from "../tooltip/Tooltip";
import ImageWithFallback from '../image/ImageWithFallback'
import { isImageFile } from '@/utils/fileUtils'

const CloseIcon = dynamic(() => import('../Icons/CloseIcon'), { ssr: false })
const FileInput = ({
  name,
  imageUpload = true,
  id = 'iFile',
  value,
  onChange,
  setError,
  maxSize = 50,
  accept = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif', 'image/webp'],
  acceptValidationMessage = 'Only support png, jpeg, jpg, gif, webp files',
  subText,
  placeholder = 'Upload Image',
  previewImageClassName,
  isClearable = true,
  isMultiple = false,
  removeFile = () => {},
  showFileName = false
}) => {
  const handleOnchange = ({ target }) => {
    // const file = target.files[0];
    // if (file) {
    //   if (accept.includes(file.type) && file?.size <= maxSize * 1024 * 1024) {
    //     setError("");
    //     const imageUrl = URL.createObjectURL(file);
    //     file.url = imageUrl;
    //     onChange(file);
    //   } else {
    //     setError(acceptValidationMessage);
    //   }
    // }
    const files = Array.from(target.files)
    const validFiles = []
    files.forEach((file) => {
      if (accept?.length === 0 || accept.includes(file.type)) {
        // if (file?.size <= maxSize * 1024 * 1024) {
        const imageUrl = URL.createObjectURL(file)
        file.url = imageUrl
        file.isImage = isImageFile(file.name)
        validFiles.push(file)
        // }
      }
    })
    if (validFiles.length === 0) {
      setError(acceptValidationMessage)
    } else {
      setError('')
      // console.log('value', value)
      onChange(
        isMultiple
          ? value
            ? [...value, ...validFiles]
            : [...validFiles]
          : validFiles[0]
      )
      // onChange(isMultiple ? [ ...validFiles] : validFiles[0]);
    }
  }

  const handleRemoveItem = (file, index) => {
    if (isMultiple) {
      onChange(value?.filter((_, i) => index !== i))
      if (!(file instanceof File)) {
        removeFile(file)
      }
    } else {
      onChange('')
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div
        className={cn(
          'border border-dashed bg-white h-[167px]  border-[#CFCFCF] p-4 rounded-lg flex flex-col relative',
          // h-[167px]
          !value?.url
            ? 'justify-center items-center'
            : 'justify-start items-start'
        )}
      >
        {/* {value?.url && isClearable && !isMultiple && (
          <CloseIcon
            onClick={(e) => {
              e.stopPropagation()
              handleRemoveItem()
            }}
            className={'absolute top-3 right-6 cursor-pointer'}
          />
        )} */}
        <label
          htmlFor={id}
          className={cn(
            'cursor-pointer items-center  justify-center flex flex-col gap-2',
            // p-3
            isMultiple &&
              value?.length > 0 &&
              'justify-baseline items-start p-0'
          )}
        >
          {!isMultiple && value?.url ? (
            <div className="relative inline-block">
              <Image
                src={
                  imageUpload || value.isImage || isImageFile(value.url)
                    ? value.url
                    : '/icons/file/doc-icon.svg'
                }
                width={135}
                height={135}
                className={cn(
                  'w-[135px] h-[135px] object-cover rounded-md border border-[#E7E7E7]',
                  previewImageClassName
                )}
                alt="uploaded-image"
              />

             

              <div className='absolute  -top-2.5 -right-2.5'>
                <RedClose  onClick={(e) => {
                  e.stopPropagation()
                  e.preventDefault()
                  handleRemoveItem()
                }} />
              </div>
            </div>
          ) : isMultiple && value?.length > 0 ? (
            showFileName ? (
              <div className="flex gap-[6px] flex-wrap">
                {value?.map((file, index) => {
                  return (
                    <div
                      key={index}
                      className="flex relative cursor-pointer flex-col gap-1 rounded-xl bg-white border border-[#E7E7E7] p-4 w-[150px] shrink-0"
                      onClick={(e) => {
                        e.stopPropagation()
                        e.preventDefault()
                      }}
                    >
                      {/* <CloseCircle
                        height={18}
                        width={18}
                        onClick={(e) => {
                          e.stopPropagation()
                          e.preventDefault()
                          handleRemoveItem(file, index)
                        }}
                        className={'absolute top-2 right-1 cursor-pointer'}
                      /> */}
                      {/* <Link
                    className="flex flex-col gap-1 cursor-pointer"
                    href={process.env.NEXT_PUBLIC_API_URL + each?.fileName}
                  > */}
                      <Image
                        src={'/icons/file/doc-icon.svg'}
                        height={40}
                        width={40}
                        alt="Document"
                      />
                      <div className="flex flex-col">
                        {/* <Tooltip
                        title={`${file?.name ? file?.name : ""}`}
                        containerClassName={"w-auto truncate"}
                        side={TOOLTIP_SIDES.BOTTOM}
                        className={
                          "max-w-[300px] word-break whitespace-normal text-left"
                        }
                      > */}{' '}
                        <span className="font-medium text-[#070708] text-xs whitespace-nowrap truncate">
                          {file?.name ? file?.name : `Document ${index + 1}`}
                        </span>
                        {/* </Tooltip> */}
                        {/* <span className="font-light text-[#565764] text-[10px]">
                        {getTimeDistance(each?.uploadedAt)}
                      </span> */}
                      </div>
                      {/* </Link> */}
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="flex gap-[6px] flex-wrap">
                {value?.map((file, index) => {
                  return (
                    <div
                      key={index}
                      className="relative group w-[73px] aspect-square rounded-lg overflow-hidden border border-[#D8D8D8] cursor-default"
                      onClick={(e) => {
                        e.stopPropagation()
                        e.preventDefault()
                      }}
                    >
                      <ImageWithFallback
                        alt="uploaded-image"
                        src={
                          imageUpload || file?.isImage || isImageFile(file?.url)
                            ? file?.url
                            : '/icons/file/doc-icon.svg'
                        }
                        baseUrl={
                          !imageUpload || file instanceof File ? '' : undefined
                        }
                        width={54}
                        height={54}
                        className="object-cover w-full h-full"
                      />
                      {/* <div
                        onClick={(e) => {
                          e.stopPropagation()
                          e.preventDefault()
                        }}
                        className="absolute hidden top-0 right-0 w-full h-full bg-black/65 group-hover:flex justify-center items-center"
                      > */}
                      <CloseCircle
                        width={12}
                        height={12}
                        className="text-[#BD1B1B] cursor-pointer absolute top-0 right-0"
                        onClick={(e) => {
                          e.stopPropagation()
                          e.preventDefault()
                          handleRemoveItem(file, index)
                        }}
                      />
                      {/* </div> */}
                    </div>
                  )
                })}
              </div>
            )
          ) : (
            <UploadPlaceholder
              subText={subText || acceptValidationMessage}
              imageUpload={imageUpload}
              placeholder={placeholder}
            />
          )}
        </label>
      </div>

      <input
        type="file"
        id={id}
        name={name}
        hidden
        accept={accept.join(', ')}
        onChange={handleOnchange}
        multiple={isMultiple}
      />
    </div>
  )
}

const UploadPlaceholder = ({ imageUpload, placeholder, subText }) => (
  <div className="flex gap-2 p-3.5 items-center justify-center ">
    {/* <Image
      src={
        imageUpload
          ? '/icons/file/image-upload-icon.svg'
          : '/icons/file/file-upload-icon.svg'
      }
      height={22}
      width={22}
      alt="upload-icon"
    /> */}
    <UploadIcon width={25} height={25} />
    <div className="text-primary_text text-xs font-medium ">{placeholder}</div>
  </div>
)

export default FileInput
