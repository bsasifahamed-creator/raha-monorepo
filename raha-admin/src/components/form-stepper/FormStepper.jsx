import { cn } from '@/utils/class-utils'
import { Tick } from '../Icons'

const FormStepper = ({
  steps = [],
  activeStepIndex,
  onStepClick = null // (stepIndex, e) => {}
}) => {
  return (
    <div className="flex gap-1 items-center overflow-x-auto shrink-0">
      {steps.map((step, stepIndex) => (
        <Step
          key={stepIndex}
          activeStepIndex={activeStepIndex}
          stepIndex={stepIndex}
          step={step}
          onStepClick={() => onStepClick(stepIndex)}
        />
      ))}
    </div>
  )
}

const Step = ({ step = {}, stepIndex, activeStepIndex, onStepClick }) => {
  const isCompleted = stepIndex < activeStepIndex
  const isActive = stepIndex === activeStepIndex
  const isDisabled = stepIndex > activeStepIndex

  return (
    <div className={cn('flex gap-1 shrink-0', stepIndex > 0 && 'grow')}>
      {stepIndex > 0 && (
        <div
          className={cn(
            'h-[1px] bg-[#E1E1E1] min-w-4 mt-4 grow',
            (isActive || isCompleted) && 'bg-primary'
          )}
        />
      )}
      <button
        onClick={!isDisabled ? onStepClick : undefined}
        type="button"
        className={cn(
          'flex flex-col items-center gap-1 shrink-0 text-xxs cursor-pointer',
          isDisabled && 'cursor-no-drop'
        )}
      >
        <div
          className={cn(
            'rounded-full p-2 w-fit bg-[#EDEDED] text-[#BDBDBD] transition-all duration-200 ease-out',
            isCompleted && 'bg-primary text-white'
          )}
        >
          <Tick width={16} height={16} />
        </div>
        <div
          className={cn(
            'font-medium text-secondary_text text-[10px] transition-all duration-200 ease-out',
            (isActive || isCompleted) && 'text-primary'
          )}
        >
          {step.title}
        </div>
      </button>
    </div>
  )
}

export default FormStepper
