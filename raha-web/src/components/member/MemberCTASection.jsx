import CTACard from './CTACard'
import MainButton from '../core/MainButton'
import { contactDetails } from '@/constants/contact-details'
import CostCalculatorModal from '../modals/CostCalculatorModal'

export default function MemberCTASection() {
  return (
    <section className='container'>
      <div className='grid grid-cols-12 gap-4'>
        <div className='col-span-12 sm:col-span-6'>
          <CTACard
            title='Need help choosing a plan?'
            description='Compare tiers and see where you save the most.'
          >
            <CostCalculatorModal buttonText='Open Calculator' />
          </CTACard>
        </div>
        <div className='col-span-12 sm:col-span-6'>
          <CTACard
            title='Contact & Support'
            description='WhatsApp support, email, and FAQs in one place.'
          >
            <MainButton href={`https://wa.me/${contactDetails.phone}`}>
              WhatsApp
            </MainButton>
          </CTACard>
        </div>
      </div>
    </section>
  )
}
