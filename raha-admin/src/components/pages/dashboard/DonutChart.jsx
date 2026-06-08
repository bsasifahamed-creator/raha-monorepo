'use client'

import * as am5 from '@amcharts/amcharts5'
import * as am5percent from '@amcharts/amcharts5/percent'
import { useEffect, useRef, useState } from 'react'
import am5themes_Animated from '@amcharts/amcharts5/themes/Animated'

import dashboard from '@/api/dashboard'
import ChartContainer from './ChartContainer'
import { useProfileGETFetch } from '@/hooks/useFetch'

const DonutChart = () => {
  const chartRef = useRef(null)

  const [totalUser, setTotalUser] = useState(0)
  const [chartData, setChartData] = useState([])

  const [isLoading] = useProfileGETFetch({
    endpointURL: dashboard.plan_analytics_summary,
    successCallBack: ({ data }) => {
      setChartData(data?.graphData)
      setTotalUser(data?.totalUsers)
    }
  })

  useEffect(() => {
    const root = am5.Root.new(chartRef.current)
    root.setThemes([am5themes_Animated.new(root)])
    root._logo?.dispose() // removes watermark

    const chart = root.container.children.push(
      am5percent.PieChart.new(root, {
        layout: root.verticalLayout,
        innerRadius: am5.percent(60), //add inner radius to pie chart to make it donut
        radius: am5.percent(75)
      })
    )

    const series = chart.series.push(
      am5percent.PieSeries.new(root, {
        valueField: 'value',
        categoryField: 'category',
        alignLabels: false,
        startAngle: 360, // makes the series start from right
        endAngle: 0, // makes it complete circle,
        legendLabelText: '{category}',
        legendValueText: '({value})'
      })
    )

    // Custom colors for each slice
    series
      .get('colors')
      .set('colors', [
        am5.color('#BDC2CA'),
        am5.color('#BD712A'),
        am5.color('#E3AE11')
      ])

    const sliceGradients = {
      Core: am5.LinearGradient.new(root, {
        rotation: 90,
        stops: [
          { color: am5.color('#D1D5DB') },
          { color: am5.color('#9CA3AF') }
        ]
      }),

      Pulse: am5.LinearGradient.new(root, {
        rotation: 90,
        stops: [
          { color: am5.color('#8B4513') },
          { color: am5.color('#CD7F32') }
        ]
      }),

      Zenith: am5.LinearGradient.new(root, {
        rotation: 90,
        stops: [
          { color: am5.color('#B47209') },
          { color: am5.color('#FACC15') }
        ]
      })
    }

    series.slices.template.adapters.add('fillGradient', (gradient, target) => {
      const category = target.dataItem?.dataContext?.category

      if (sliceGradients[category]) {
        return sliceGradients[category]
      }
      return gradient
    })

    // Slice styling
    series.slices.template.setAll({
      //   fillGradient: gradient,
      stroke: am5.color('#ffffff'),
      strokeWidth: 3,
      cornerRadius: 9,
      strokeOpacity: 1,
      toggleKey: 'none',
      clickable: false
    })

    // Create a tooltip
    const tooltip = am5.Tooltip.new(root, {
      pointerOrientation: 'vertical',
      dx: 20,
      dy: -10,
      getFillFromSprite: false,
      autoTextColor: false
    })

    // Attach tooltip to slices
    series.slices.template.set('tooltip', tooltip)

    //  tooltip text
    series.slices.template.set('tooltipText', '{category} : {value}')

    // tooltip container styles
    tooltip.get('background').setAll({
      fill: am5.color('#1E1B39'),
      stroke: 0
    })

    tooltip.label.setAll({
      fill: am5.color('#ffffff'),
      fontSize: 14,
      fontWeight: '400'
    })

    series.labels.template.set('forceHidden', true)
    series.ticks.template.set('forceHidden', true)

    series.bullets.push((root, series, dataItem) => {
      const dataContext = dataItem.dataContext
      if (dataContext.value > 0) {
        return am5.Bullet.new(root, {
          sprite: am5.Label.new(root, {
            text: dataContext.percentage,
            centerX: am5.p50,
            centerY: am5.p50,
            fill: am5.color('#ffffff'),
            fontWeight: '700',
            fontSize: 18,
            shadowColor: am5.color('#000000'),
            shadowBlur: 2,
            shadowOpacity: 0.2,
            shadowOffsetY: 1
          })
        })
      }
    })

    // label for totalUser
    series.children.push(
      am5.Label.new(root, {
        text: totalUser,
        centerX: am5.p50,
        centerY: am5.p50,
        fill: am5.color('#1E1B39'),
        fontSize: 28,
        dy: -10,
        fontWeight: '700'
      })
    )

    series.children.push(
      am5.Label.new(root, {
        text: 'Users',
        centerX: am5.p50,
        centerY: am5.p50,
        dy: 15,
        fill: am5.color('#9291A5'),
        fontSize: 14,
        fontWeight: '400'
      })
    )

    var legend = chart.children.push(
      am5.Legend.new(root, {
        centerX: am5.percent(50),
        x: am5.percent(50),
        marginTop: 15,
        marginBottom: 15
      })
    )

    // Remove gradient from legend markers
    legend.markerRectangles.template.adapters.add(
      'fillGradient',
      () => undefined
    )
    series.events.on('datavalidated', function () {
      legend.data.setAll(series.dataItems)
    })

    // Set data
    series.data.setAll(chartData)

    // Animate
    series.appear(1000, 100)

    return () => {
      root.dispose()
    }
  }, [chartData])

  return (
    <ChartContainer isLoading={isLoading} title={'Plan Analytics Summary'}>
      <div ref={chartRef} style={{ width: '100%', height: '390px' }} />
    </ChartContainer>
  )
}

export default DonutChart
