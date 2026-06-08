import { BackArrow } from '@/components/Icons'

const BackToPage = ({
  className = '',
  text = 'Go Back',
  backAction = () => history.back()
}) => {
  return (
    <div
      onClick={backAction}
      className={`inline-flex w-fit items-center ${className}`}
    >
      <div className='flex items-center gap-1.5'>
        <BackArrow className='cursor-pointer' />
        <div className='cursor-pointer text-xs text-[#666F8D]'>{text}</div>
      </div>
    </div>
  )
}

export default BackToPage
