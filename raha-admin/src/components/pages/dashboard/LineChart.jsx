'use client'

import { useMemo, useState } from 'react'
import dynamic from 'next/dynamic'

import FilterTabs from './FilterTabs'
import dashboard from '@/api/dashboard'
import ChartContainer from './ChartContainer'
import { formatChartLabel } from '@/utils/dateUtils'
import { useProfileGETFetch } from '@/hooks/useFetch'
import SelectField from '@/components/inputs/SelectField'

const Chart = dynamic(() => import('react-apexcharts'), {
  ssr: false
})

export default function LineChart() {
  const types = {
    sales: 'sales',
    visits: 'visits'
  }

  const ranges = [
    { label: 'Daily', value: 'Daily' },
    { label: 'Weekly', value: 'Weekly' },
    { label: 'Monthly', value: 'Monthly' },
    { label: 'Yearly', value: 'Yearly' }
  ]

  const [selectedFilter, setSelectedFilter] = useState({
    datePeriod: 'Monthly',
    type: types.sales
  })

  const [dataLoading, chartData] = useProfileGETFetch({
    endpointURL: dashboard.performance_summary,
    requestBody: {
      datePeriod: selectedFilter?.datePeriod,
      type: selectedFilter?.type
    },
    refetchFlags: [selectedFilter.datePeriod, selectedFilter.type],
    formatResponseCallback: ({ graphData }) => {
      const result = { series: [], labels: [] }
      for (const item of graphData) {
        result.series.push(item.count)
        result.labels.push(
          formatChartLabel(item.label, selectedFilter?.datePeriod)
        )
      }
      return result
    }
  })

  const series = useMemo(
    () => [
      {
        name: selectedFilter.type === 'sales' ? 'Sales' : 'Visits',
        data: chartData?.series || []
      }
    ],
    [chartData, selectedFilter.type]
  )

  const options = useMemo(
    () => ({
      chart: {
        height: 350,
        type: 'area',
        toolbar: {
          show: false
        }
      },
      dataLabels: {
        enabled: false
      },
      stroke: {
        curve: 'smooth',
        width: 3
      },
      colors: ['#8D30FF'],
      xaxis: {
        categories: chartData?.labels || [],
        labels: {
          style: {
            colors: '#8D30FF'
          }
        },
        crosshairs: {
          show: true,
          width: 1,
          position: 'front',
          stroke: {
            color: '#8D30FF',
            width: 3,
            dashArray: 0
          }
        },
        tooltip: {
          enabled: false
        }
      },
      yaxis: {
        labels: {
          style: {
            colors: '#615E83'
          },
          // min: 0,
          // max: 100,
          formatter: (value) => {
            if (value >= 1000) {
              return `${(value / 1000).toFixed(0)}k`
            }
            return value
          }
        }
      },
      tooltip: {
        theme: 'light'
        // y: {
        //   formatter: (val) => {
        //     return `${val} ${selectedFilter.type}`
        //   }
        // }
      },
      grid: {
        borderColor: '#E5E5EF',
        strokeDashArray: 7
      },
      fill: {
        type: 'solid',
        opacity: 0
      },
      markers: {
        size: 0,
        colors: ['#8D30FF'],
        strokeColors: '#FFFFFF',
        strokeWidth: 2,
        hover: {
          size: 8,
          sizeOffset: 1.5
        }
      },
      legend: {
        position: 'top',
        horizontalAlign: 'right'
      }
    }),
    [chartData]
  )

  return (
    <ChartContainer isLoading={dataLoading} title={'Performance Summary'}>
      <div className='flex flex-col gap-7'>
        <div className='mt-3 flex w-full items-center justify-end'>
          {/* <FilterTabs
            tabLabels={['Sales', 'Visits']}
            getSelectedTabKey={(selectedKey) => {
              setSelectedFilter(selectedKey.toLowerCase())
            }}
          /> */}
          <SelectField
            isClearable={false}
            defaultValue={ranges[2]}
            onChange={(e) =>
              setSelectedFilter((prev) => ({
                ...prev,
                datePeriod: e?.value || 'Monthly'
              }))
            }
            className='max-w-[150px] text-xs font-semibold text-[#19213D]'
            options={ranges}
            placeholder='Select Range'
          />
        </div>
        <Chart
          options={options}
          series={series}
          type='area'
          height={300}
          // width={489}
        />
      </div>
    </ChartContainer>
  )
}
