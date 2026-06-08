import Link from 'next/link'
import FadeUpSection from '../core/FadeUpAnimation'
import SectionHeading from '../core/SectionHeading'
import HelpIcon from '../icons/HelpIcon'
import { contactDetails } from '@/constants/contact-details'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent
} from '../ui/accordion'

export default function SupportSection() {
  const faqList = [
    {
      question: 'Is this insurance?',
      answer:
        'No. Raha provides negotiated savings via a loyalty program, not insurance coverage.'
    },
    {
      question: 'When will I receive my card?',
      answer:
        'Digital Card will be available on the spot and Physical card will be dispatched within 1 Hour After Purchase.'
    },
    {
      question: 'Can I cancel anytime?',
      answer:
        'Yes. You can cancel your plan anytime directly from your dashboard.'
    }
  ]
  return (
    <section>
      <div className="container">
        <div className="flex flex-col gap-4 sm:gap-8">
          <FadeUpSection>
            <SectionHeading>Need Help?</SectionHeading>
          </FadeUpSection>
          <div className="grid grid-cols-12 gap-4">
            <div className="mt-2 md:mt-5 lg:mt-32 col-span-12 md:col-span-5 lg:col-span-6">
              <FadeUpSection>
                <div className="flex flex-col items-start gap-2 group">
                  <HelpIcon className="text-[#404040] group-hover:text-[#D180FF] transition-all duration-300" />
                  <p className="font-cygre-medium text-md sm:text-lg 2xl:text-xl text-[#959595]">
                    For quick support
                  </p>
                  <Link
                    href={`tel:${contactDetails.phone}`}
                    className="font-cygre-medium text-xl sm:text-2xl xl:text-[28px] 2xl:text-[32px] text-white hover:text-[#D180FF] transition-all duration-300"
                  >
                    {contactDetails.phone}
                  </Link>
                </div>
              </FadeUpSection>
            </div>
            <div className="col-span-12 md:col-span-7 lg:col-span-6">
              <Accordion
                defaultValue="item-1"
                type="single"
                className="flex flex-col gap-4"
                collapsible
              >
                {faqList.map((faq, index) => (
                  <FadeUpSection key={index}>
                    <AccordionItem value={`item-${index + 1}`}>
                      <AccordionTrigger className="">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent>{faq.answer}</AccordionContent>
                    </AccordionItem>
                  </FadeUpSection>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
