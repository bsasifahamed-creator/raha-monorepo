const PlanRepo = require('../../repos/PlanRepo')

module.exports = async () => {
  const plans = [
    { name: 'Core', tier: 1, amount: 228 },
    { name: 'Pulse', tier: 2, amount: 348 },
    { name: 'Zenith', tier: 3, amount: 468 }
  ]

  for (const plan of plans) {
    const existingPlan = await PlanRepo.findOneData({ name: plan.name, deleted: false })
    if (!existingPlan) {
      await PlanRepo.saveData({
        name: plan.name,
        tier: plan.tier,
        amount: plan.amount
      })
    }
  }
}
