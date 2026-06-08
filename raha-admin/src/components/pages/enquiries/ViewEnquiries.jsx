import { Enquiries} from '@/components/Icons'
import Modal from '@/components/modal/Modal'
import { DEFAULT_COUNTRY_CODE } from '@/constants/app/constants'

export default function ViewEnquiries({
  data,
  isOpen = false,
  setIsOpen = () => {}
}) {
  const { fullName, email, phoneNumber, message } = data

  return (
    <Modal
      isForm
      isOpen={isOpen}
      headerParams={{
        title: `Enquiries`,
        description: `${fullName} | ${DEFAULT_COUNTRY_CODE} ${phoneNumber} | ${email}`,
        icon: Enquiries
      }}
    >
      <Modal.Body>
        <div className='border-card_border w-full rounded-[8px] border bg-white p-3 shadow-md min-h-[100px]'>
          <p className='text-primary_text text-xs'>{message}</p>
        </div>
      </Modal.Body>

      <Modal.Footer
        primaryButtonParams={{
          text: 'Okay',
          onClick: () => {
            setIsOpen(false)
          },
          className: 'w-[86px]'
        }}
        havePrimaryButton={true}
      />
    </Modal>
  )
}
