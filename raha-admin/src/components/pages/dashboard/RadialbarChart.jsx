import React, { useState } from 'react'
import ChartContainer from './ChartContainer'
import ReactApexChart from 'react-apexcharts'
import DonutChartLoader from '@/components/loaders/DonutChartLoader'
import { SERVICE_CATEGORY_TYPE } from '@/constants/service-category/ServiceCategoryType'
import { useProfileGETFetch } from '@/hooks/useFetch'
import dashboard from '@/api/dashboard'

export default function RadialbarChart({
  height = 350,
  // height = 232,
  colors = [],
  title = '',
  serviceType
}) {
  const [listData, setListData] = useState(null)
  const [dataLoading] = useProfileGETFetch({
    endpointURL: dashboard.top_services,
    abortSameRequestFound: false,
    requestBody: {
      serviceType,
      count: 3
    },
    successCallBack: (res) => {
      const total = res?.reduce((p, c) => p + c?.matchingOrdersCount, 0)
      setListData({
        series: res?.map((i) =>
          parseFloat(((i?.matchingOrdersCount / total) * 100).toFixed(2))
        ),
        labels: res?.map((i) => i?.name),
        values: res?.map((i) => i?.matchingOrdersCount),
        total
      })
    }
  })

  const series = listData?.series || []
  // const colors = ['#00BFA6', '#4B7BEC', '#FFA726', '#8E44AD']
  const options = {
    chart: {
      // height: height,
      type: 'radialBar'
      // events: {
      //   dataPointMouseEnter: function (event, chartContext, config) {
      //     const index = config.dataPointIndex
      //     const percentage = ((series[index] / total) * 100).toFixed(1)
      //     setHoverValue(`${percentage}%`)
      //   },
      //   dataPointMouseLeave: function () {
      //     setHoverValue(null)
      //   }
      // }
    },
    plotOptions: {
      radialBar: {
        dataLabels: {
          name: {
            fontSize: '12px',
            offsetY: 20,
            fontWeight: 400,
            color: colors[0]
          },
          value: {
            fontSize: '24px',
            offsetY: -20,
            fontWeight: 700,
            color: colors[0]
          },
          total: {
            show: false,
            label: 'Total',
            formatter: function (w) {
              // Calculate the total of all series
              return series?.reduce((a, b) => a + b, 0) / series.length
              //  + '%'
            }
          }
        },
        hollow: {
          size: '40%'
        },
        track: {
          background: '#f2f2f2',
          strokeWidth: '97%',
          margin: 5
        }
      }
    },
    stroke: {
      lineCap: 'round'
    },
    labels: listData?.labels || [],
    colors: colors,
    legend: {
      show: true,
      position: 'bottom',
      horizontalAlign: 'center',
      formatter: function (legendName, opts) {
        return [
          `<div style="color: ${colors[0]};margin-left: 16px; width:100%;word-break: break-word;font-family: Sora;font-weight: 600;font-style: SemiBold;font-size: 16px;">`,
          legendName,
          '</div>',
          // `<div style="color: ${colors[0]}">`,
          `<div style="color: #19213D;font-family: Sora;font-weight: 500;font-size: 16px;">`,
          listData?.values[opts.seriesIndex],
          '</div>'
        ].join('')
      },
      markers: {
        // width: 12,
        // height: 12,
        // strokeWidth: 0,
        // radius: 12,
        size: 5
      },
      itemMargin: {
        horizontal: 5,
        vertical: 5
      },
      fontSize: '16px',
      fontFamily: 'Sora',
      fontWeight: 600,
      labels: {
        colors: '#666F8D',
        useSeriesColors: false
      }
    }
  }

  return (
    <ChartContainer
      className={'customLegendChart'}
      title={title}
      // isLoading={dataLoading}
    >
      {!dataLoading && (
        <ReactApexChart
          options={options}
          series={series}
          type="radialBar"
          height={height}
          // className={'h-full'}
        />
      )}
      {dataLoading && (
        <DonutChartLoader className={'w-full h-[350px] bg-white'} />
      )}
    </ChartContainer>
  )
}
