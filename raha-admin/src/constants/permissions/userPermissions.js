export const PERMISSION_ACTIONS = Object.freeze({
  LIST: 'list',
  ADD: 'add',
  EDIT: 'add',
  DELETE: 'delete',
  VIEW: 'list'
})

export const PERMISSION_MODULES = Object.freeze({
  DASHBOARD: 'dashboard',
  CUSTOMER: 'customer',
  PARTNER: 'partner',
  SALES: 'sales',
  ENQUIRIES: 'enquiries',
  REDEMPTION: 'redemption',
  AFFILIATE: 'affiliate',
  CATEGORY: 'category',
  PLAN: 'plan',
  AFFILIATETYPE: 'affiliate-type',
  PARTNERREDEMPTION: 'partnerRedemption',
  CUSTOMERREDEMPTION: 'customerRedemption',
  TRANSACTION: 'transaction'
})

const USER_PERMISSIONS = Object.freeze({
  admin: [
    {
      module: PERMISSION_MODULES.DASHBOARD,
      action: [PERMISSION_ACTIONS.LIST],
      path: '/dashboard'
    },
    {
      module: PERMISSION_MODULES.CUSTOMER,
      action: [PERMISSION_ACTIONS.LIST],
      path: '/customer'
    },
    {
      module: PERMISSION_MODULES.PARTNER,
      action: [PERMISSION_ACTIONS.LIST],
      path: '/partner'
    },
    {
      module: PERMISSION_MODULES.SALES,
      action: [PERMISSION_ACTIONS.LIST],
      path: '/sales'
    },
    {
      module: PERMISSION_MODULES.ENQUIRIES,
      action: [PERMISSION_ACTIONS.LIST],
      path: '/enquiries'
    },
    {
      module: PERMISSION_MODULES.REDEMPTION,
      action: [PERMISSION_ACTIONS.LIST],
      path: '/redemption'
    },
    {
      module: PERMISSION_MODULES.AFFILIATE,
      action: [PERMISSION_ACTIONS.LIST],
      path: '/affiliate'
    },
    {
      module: PERMISSION_MODULES.CATEGORY,
      action: [PERMISSION_ACTIONS.LIST],
      path: '/category'
    },
    {
      module: PERMISSION_MODULES.PLAN,
      action: [PERMISSION_ACTIONS.LIST],
      path: '/plan'
    },
    {
      module: PERMISSION_MODULES.AFFILIATETYPE,
      action: [PERMISSION_ACTIONS.LIST],
      path: '/affiliate-type'
    },
    {
      module: PERMISSION_MODULES.PARTNERREDEMPTION,
      action: [PERMISSION_ACTIONS.LIST],
      path: '/partnerRedemption'
    },
    {
      module: PERMISSION_MODULES.CUSTOMERREDEMPTION,
      action: [PERMISSION_ACTIONS.LIST],
      path: '/customerRedemption'
    },
    {
      module: PERMISSION_MODULES.TRANSACTION,
      action: [PERMISSION_ACTIONS.LIST],
      path: '/transaction'
    },
    {
      module: PERMISSION_MODULES.TRANSACTION,
      action: [PERMISSION_ACTIONS.LIST],
      path: '/users'
    },
    {
      module: PERMISSION_MODULES.TRANSACTION,
      action: [PERMISSION_ACTIONS.LIST],
      path: '/user-group'
    },
    {
      path: '/forbidden'
    }
  ]
})

export default USER_PERMISSIONS
