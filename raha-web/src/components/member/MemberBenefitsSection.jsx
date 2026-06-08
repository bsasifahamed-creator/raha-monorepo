import BenefitsGroup from '../plan-detail/BenefitsGroup'

export default function MemberBenefitsSection({ categoryBenefitData }) {
  return (
    <section className='container' id='benefits'>
      <div className='flex flex-col gap-6'>
        <h2 className='font-cygre-medium text-4xl text-white'>Benefits</h2>

        {categoryBenefitData?.map((eachData) => (
          <BenefitsGroup
            key={eachData?._id}
            category={eachData?.category?.name}
            benefits={eachData?.benefits}
          />
        ))}
      </div>
    </section>
  )
}
