const AffiliateRepo = require('../../../../../app/repos/AffiliateRepo')
const { convertToObjectID } = require('../../../../../core/utility/helpers/mongoose_helper')
const { PAYMENT_STATUS } = require('../../../../../app/utility/constants/payment_constants')
const { AFFILIATE_STATUS } = require('../../../../../app/utility/constants/affiliate_constants')
const { createLookupAndUnwindStage } = require('../../../../../core/utility/helpers/mongodb_helper')

/**
 * List Affiliates
 * @param {Object} params
 * @param {Number} params.limit
 * @param {Number} params.skip
 * @param {string} params.searchText
 * @param {string} params.affiliateTypeId
 * @param {boolean} params.includeSales - Include sales data for dashboard table
 */
module.exports = async ({
  limit = 10,
  skip = 0,
  searchText,
  affiliateTypeId,
  includeSales = false
}) => {
  const matchQuery = {
    status: AFFILIATE_STATUS.VERIFIED
  }

  if (searchText) {
    matchQuery.name = { $regex: searchText, $options: 'i' }
  }

  if (affiliateTypeId) {
    matchQuery.affiliateType = convertToObjectID(affiliateTypeId)
  }

  const [data] = await AffiliateRepo.aggregateData([
    {
      $match: matchQuery
    },
    ...createLookupAndUnwindStage({
      from: 'affiliatetypes',
      localField: 'affiliateType',
      foreignField: '_id',
      as: 'affiliateType'
    }),
    {
      $project: {
        refNo: 1,
        name: 1,
        location: 1,
        phoneNumber: 1,
        affiliateType: { name: 1 },
        tlNumber: 1,
        active: 1
      }
    },
    ...(includeSales
      ? [
          {
            $lookup: {
              from: 'planpurchases',
              localField: '_id',
              foreignField: 'affiliate',
              pipeline: [
                {
                  $match: {
                    paymentStatus: PAYMENT_STATUS.PAID
                  }
                },
                {
                  $group: {
                    _id: null,
                    totalSaleAmount: { $sum: '$totalPaid' }
                  }
                }
              ],
              as: 'sales'
            }
          },
          {
            $addFields: {
              totalSaleAmount: {
                $ifNull: [{ $arrayElemAt: ['$sales.totalSaleAmount', 0] }, 0]
              }
            }
          },
          { $project: { sales: 0 } }
        ]
      : []),
    {
      $sort: includeSales ? { totalSaleAmount: -1 } : { refNo: -1 }
    },
    {
      $facet: {
        data: [
          {
            $skip: Number(skip)
          },
          {
            $limit: Number(limit)
          }
        ],
        totalCount: [
          {
            $count: 'totalCount'
          }
        ]
      }
    }
  ])

  return {
    data: data?.data,
    totalCount: data?.totalCount?.[0]?.totalCount ?? 0
  }
}
