import PartnersPlanDiscountCard from './PartnersPlanDiscountCard'

export default function PartnersPlanDiscountSection({ partnerDetails }) {
  const availablePlans = Array.isArray(partnerDetails)
    ? partnerDetails
    : Array.isArray(partnerDetails?.plans)
      ? partnerDetails.plans
      : []
  const fallbackCategories = Array.isArray(partnerDetails?.categories)
    ? partnerDetails.categories
    : []

  const normalizePlanName = (value) => (value || '').toLowerCase().trim()
  const planCards = [
    {
      key: 'core',
      title: 'Core',
      image: '/assets/dynamic/images/plan-card-with-name/core-card.webp'
    },
    {
      key: 'pulse',
      title: 'Pulse',
      image: '/assets/dynamic/images/plan-card-with-name/pulse-card.webp'
    },
    {
      key: 'zenith',
      title: 'Zenith',
      image: '/assets/dynamic/images/plan-card-with-name/zenith-card.webp'
    }
  ]

  return (
    <section>
      <div className='container'>
        <div className='grid gap-4 sm:grid-cols-3 sm:gap-2'>
          {planCards.map((card) => {
            const cardKey = normalizePlanName(card.key)
            const cardTitle = normalizePlanName(card.title)
            const matchedPlan = availablePlans.find(
              (plan) =>
                normalizePlanName(plan?.name || plan?.title) === cardKey ||
                normalizePlanName(plan?.name || plan?.title) === cardTitle
            )
            const matchedCategories = Array.isArray(matchedPlan?.categories)
              ? matchedPlan.categories
              : fallbackCategories.filter((category) => {
                  const categoryPlanName = normalizePlanName(
                    category?.plan?.name ||
                      category?.plan?.title ||
                      category?.planName ||
                      category?.plan
                  )
                  return categoryPlanName === cardKey || categoryPlanName === cardTitle
                })
            return (
              <PartnersPlanDiscountCard
                key={card.key}
                image={card.image}
                title={card.title}
                partnerName={partnerDetails?.name}
                category={matchedCategories}
                notAvailable={!matchedPlan}
              />
            )
          })}
        </div>
      </div>
    </section>
  )
}
