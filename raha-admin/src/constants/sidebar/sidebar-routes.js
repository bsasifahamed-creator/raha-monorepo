import { PERMISSION_MODULES } from '../permissions/userPermissions'

import {
  Dashboard,
  Customer,
  Partner,
  Sales,
  Redemption,
  Affiliate,
  Master,
  Report,
  Enquiries
} from '@/components/Icons'

export const SIDEBAR_ROUTES = Object.freeze([
  {
    href: '/dashboard',
    title: 'Dashboard',
    icon: Dashboard,
    moduleName: PERMISSION_MODULES.DASHBOARD
  },
  {
    href: '/customer',
    title: 'Customers',
    icon: Customer,
    moduleName: PERMISSION_MODULES.CUSTOMER
  },
  {
    href: '/partner',
    title: 'Partner',
    icon: Partner,
    moduleName: PERMISSION_MODULES.PARTNER
  },

  {
    href: '/sales',
    title: 'Sales',
    icon: Sales,
    moduleName: PERMISSION_MODULES.SALES
  },
  {
    href: '/enquiries',
    title: 'Enquiries',
    icon: Enquiries,
    moduleName: PERMISSION_MODULES.ENQUIRIES
  },
  // {
  //   href: '/redemption',
  //   title: 'Redemptions',
  //   icon: Redemption,
  //   moduleName: PERMISSION_MODULES.REDEMPTION
  // },
  {
    href: '/affiliate',
    title: 'Affiliate',
    icon: Affiliate,
    moduleName: PERMISSION_MODULES.AFFILIATE
  },
  {
    icon: Report,
    title: 'Reports',
    haveSubRoutes: true,
    subRoutes: [
      // {
      //   href: '/partnerRedemption',
      //   title: 'Partner Redemption',
      //   moduleName: PERMISSION_MODULES.PARTNERREDEMPTION
      // },
      // {
      //   href: '/customerRedemption',
      //   title: 'Customer Redemption',
      //   moduleName: PERMISSION_MODULES.CUSTOMERREDEMPTION
      // },
      {
        href: '/transaction',
        title: 'Transaction',
        moduleName: PERMISSION_MODULES.TRANSACTION
      },

    ]
  },
  {
    icon: Master,
    title: 'Master',
    haveSubRoutes: true,
    subRoutes: [
      {
        href: '/category',
        title: 'Category',
        moduleName: PERMISSION_MODULES.CATEGORY
      },
      {
        href: '/plan',
        title: 'Plan',
        moduleName: PERMISSION_MODULES.PLAN
      },
      {
        href: '/affiliate-type',
        title: 'Affiliate Types',
        moduleName: PERMISSION_MODULES.AFFILIATETYPE
      }
    ]
  }
  // {
  //   icon: Master,
  //   title: 'Users',
  //   haveSubRoutes: true,
  //   subRoutes: [
  //     {
  //       href: '/users',
  //       title: 'Users'
  //     },
  //     {
  //       href: '/user-group',
  //       title: 'User Group'
  //     }
  //   ]
  // }
])
