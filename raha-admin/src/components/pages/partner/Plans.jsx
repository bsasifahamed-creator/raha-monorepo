'use client'

import { cn } from '@/utils/class-utils'
import TickIcon from '@/components/Icons/partner/TickIcon'
import ColouredTickIcon from '@/components/Icons/partner/ColouredTickIcon'

const Plans = ({ plans, onChange, activePlan }) => {
  const planStyles = {
    Core: {
      border: 'border-[#E5E5E5]',
      bg: 'bg-gradient-to-b from-[#F0F0F0] to-[#BABABA]',
      text: 'bg-gradient-to-r from-[#2B2B2B] to-[#7B7B7B] bg-clip-text text-transparent'
    },
    Pulse: {
      border: 'border-[#EBD6C0]',
      bg: 'bg-gradient-to-b from-[#FDECD9] to-[#BA9C7C]',
      text: 'bg-gradient-to-r from-[#472808] to-[#AC6921] bg-clip-text text-transparent'
    },
    Zenith: {
      border: 'border-[#EFDEAC]',
      bg: 'bg-gradient-to-b from-[#FFEDCC] to-[#EED275] ',
      text: 'bg-gradient-to-r from-[#8C6700] to-[#E6A900] bg-clip-text text-transparent'
    },
    default: {
      border: 'border-[#DADCE3]',
      bg: 'bg-white',
      text: 'text-[#A2A2A2]'
    }
  }

  const handlePlan = (id) => {
    onChange?.(id)
  }

  return (
    <div className='grid grid-cols-3 gap-1'>
      {plans.map((plan) => {
        const isSelected = activePlan === plan.value
        const style = isSelected ? planStyles[plan.label] : planStyles.default

        return (
          <div
            key={plan.value}
            onClick={() => {
              if (plan.isDisabled) return
              handlePlan(plan.value)
            }}
            className={cn(
              'flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border py-3 transition',
              style.border,
              style.bg,
              plan.isDisabled ? 'cursor-not-allowed' : ''
            )}
          >
            {isSelected ? <ColouredTickIcon /> : <TickIcon />}
            <p className={`font-semibold ${style.text}`}>{plan.label}</p>
          </div>
        )
      })}
    </div>
  )
}

export default Plans

// 'use client'
// import { useEffect, useState } from 'react'
// import TickIcon from '@/components/Icons/partner/TickIcon'
// import ColouredTickIcon from '@/components/Icons/partner/ColouredTickIcon'
// // import { PLAN_STYLES } from '@/constants/planStyle/planStyle'

// const Plans = ({ plans, onChange, activePlan, availablePlan }) => {
//   const [selectedPlan, setSelectedPlan] = useState('')
//   const [enabledPlans, setEnabledPlans] = useState([])

//   const PLAN_STYLES = {
//     Core: {
//       border: 'border-[#E5E5E5]',
//       bg: 'bg-gradient-to-b from-[#F0F0F0] to-[#BABABA]',
//       text: 'bg-gradient-to-r from-[#2B2B2B] to-[#7B7B7B] bg-clip-text text-transparent',
//       cursor: 'cursor-pointer'
//     },
//     Pulse: {
//       border: 'border-[#EBD6C0]',
//       bg: 'bg-gradient-to-b from-[#FDECD9] to-[#BA9C7C]',
//       text: 'bg-gradient-to-r from-[#472808] to-[#AC6921] bg-clip-text text-transparent',
//       cursor: 'cursor-pointer'
//     },
//     Zenith: {
//       border: 'border-[#EFDEAC]',
//       bg: 'bg-gradient-to-b from-[#FFEDCC] to-[#EED275]',
//       text: 'bg-gradient-to-r from-[#8C6700] to-[#E6A900] bg-clip-text text-transparent',
//       cursor: 'cursor-pointer'
//     },
//     disabled: {
//       border: 'border-[#E5E5E5]',
//       bg: 'bg-[#F9F9F9]',
//       text: 'text-[#C0C0C0]'
//     },
//     default: {
//       border: 'border-[#DADCE3]',
//       bg: 'bg-white',
//       text: 'text-[#A2A2A2]',
//       cursor: 'cursor-pointer'
//     }
//   }

//     useEffect(() => {
//     if (activePlan) {
//       setSelectedPlan(activePlan)
//     }
//   }, [activePlan])

//   useEffect(() => {
//     if (availablePlan?.length > 0) {
//       setEnabledPlans(availablePlan.map((p) => p.id))
//     }
//   }, [availablePlan])

//   const handlePlan = (id) => {
//     if (!enabledPlans.includes(id)) return
//     setSelectedPlan(id)
//     onChange?.(id)
//   }

//   return (
//     <div className="grid grid-cols-3 gap-1">
//       {plans
//         .map((plan) => {
//           const isSelected = selectedPlan === plan.id
//           const isEnabled = enabledPlans.includes(plan.id)
//           const style = isSelected
//             ? PLAN_STYLES[plan.name]
//             : isEnabled
//             ? PLAN_STYLES.default
//             : PLAN_STYLES.disabled

//           return (
//             <div
//               key={plan.id}
//               onClick={() => handlePlan(plan.id)}
//               className={`h-[45px] gap-[2.5px] border ${style.border} rounded-[5px] flex cursor-pointer items-center justify-center  transition ${
//                 style.bg
//               } ${isEnabled ? '' : 'opacity-60'}`}
//             >
//               {isSelected ? <ColouredTickIcon /> : <TickIcon />}
//               <p className={`text-[16px] font-[600] ${style.text}`}>
//                 {plan.name}
//               </p>
//             </div>
//           )
//         })
//         .reverse()}
//     </div>
//   )
// }

// export default Plans
