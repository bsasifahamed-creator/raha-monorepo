import CostCalculatorModal from '../modals/CostCalculatorModal'

export default function EstimateSavingDiv() {
  return (
    <div className='flex flex-col items-start gap-4'>
      <div className='flex flex-col items-start gap-0.5'>
        <h4 className='font-cygre-book text-lg text-white lg:text-[19px] xl:text-xl 2xl:text-2xl'>
          Estimate your savings
        </h4>
        <p className='font-cygre-book text-[13px] text-white/60 2xl:text-sm'>
          Pick your plan and category, enter a bill amount, and see your
          discount instantly.
        </p>
      </div>

      <CostCalculatorModal
        buttonText='Cost Calculator'
        buttonClassName={'bg-[#13542D]'}
      />
    </div>
  )
}
