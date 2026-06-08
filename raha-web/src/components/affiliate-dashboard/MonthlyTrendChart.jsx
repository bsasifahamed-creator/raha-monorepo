'use client'

import React, { useLayoutEffect, useRef } from 'react'
import * as am5 from '@amcharts/amcharts5'
import * as am5xy from '@amcharts/amcharts5/xy'
import am5themes_Animated from '@amcharts/amcharts5/themes/Animated'

import { formatWeeklyLabel } from '@/utils/date-utils'

const MonthlyTrendChart = ({ monthlyTrend = [] }) => {
  const chartRef = useRef(null)

  useLayoutEffect(() => {
    if (!chartRef.current) return

    // Create root element
    let root = am5.Root.new(chartRef.current)

    // Set themes
    root.setThemes([am5themes_Animated.new(root)])

    // Remove logo
    root._logo.dispose()

    // Create chart
    let chart = root.container.children.push(
      am5xy.XYChart.new(root, {
        panX: true,
        panY: true,
        wheelX: 'none',
        wheelY: 'none',
        pinchZoomX: false, // disable pinch zoom
        paddingLeft: 0,
        paddingRight: 1
      })
    )

    // Hide zoom-out button
    chart.zoomOutButton.set('forceHidden', true)

    // Add cursor
    let cursor = chart.set('cursor', am5xy.XYCursor.new(root, {}))
    cursor.lineY.set('visible', false)

    // Create axes
    let xRenderer = am5xy.AxisRendererX.new(root, {
      minGridDistance: 30,
      minorGridEnabled: true
    })

    xRenderer.labels.template.setAll({
      fontSize: 12,
      fontFamily: 'Cygre-Medium',
      centerY: am5.p50,
      centerX: am5.p50,
      paddingTop: 20,
      fill: am5.color(0xa1a1a1) // set X axis labels to white
    })

    // Remove vertical grid lines
    xRenderer.grid.template.setAll({ strokeOpacity: 0 }) // hide vertical lines

    let xAxis = chart.xAxes.push(
      am5xy.CategoryAxis.new(root, {
        maxDeviation: 0.3,
        categoryField: 'label',
        renderer: xRenderer,
        tooltip: null
      })
    )

    let yRenderer = am5xy.AxisRendererY.new(root, { strokeOpacity: 0.1 })
    yRenderer.labels.template.setAll({
      fontFamily: 'Cygre-Book',
      fill: am5.color(0xffffff) // set Y axis labels to white
    })

    let yAxis = chart.yAxes.push(
      am5xy.ValueAxis.new(root, {
        maxDeviation: 0.3,
        renderer: yRenderer,
        min: 0,
        extraMax: 0.1,
        strictMinMax: true // Force interval to 100
      })
    )

    // Create series
    let series = chart.series.push(
      am5xy.ColumnSeries.new(root, {
        name: 'Series 1',
        xAxis: xAxis,
        yAxis: yAxis,
        valueYField: 'value',
        sequencedInterpolation: true,
        categoryXField: 'label',
        tooltip: am5.Tooltip.new(root, {
          labelText: '{valueY}',
          getFillFromSprite: false,
          background: am5.RoundedRectangle.new(root, {
            fill: am5.color(0xcacaca),
            fillOpacity: 0.8,
            strokeOpacity: 0,
            cornerRadiusTL: 5,
            cornerRadiusTR: 5,
            cornerRadiusBL: 5,
            cornerRadiusBR: 5
          }),
          label: am5.Label.new(root, {
            fill: am5.color(0xffffff),
            fontSize: 14,
            fontWeight: '500',
            paddingTop: 5,
            paddingBottom: 5,
            paddingLeft: 10,
            paddingRight: 10
          })
        })
      })
    )

    series.columns.template.setAll({
      width: 40, // bar width
      cornerRadiusTL: 5,
      cornerRadiusTR: 5,
      strokeOpacity: 1,
      strokeWidth: 0.5
    })

    // Apply a linear gradient to the stroke (border)
    series.columns.template.set(
      'strokeGradient',
      am5.LinearGradient.new(root, {
        stops: [{ color: am5.color(0xffffff) }, { color: am5.color(0x999999) }],
        rotation: 90
      })
    )

    // Add gradient fill
    series.columns.template.set(
      'fillGradient',
      am5.LinearGradient.new(root, {
        stops: [{ color: am5.color(0xaf5bbc) }, { color: am5.color(0x543b95) }],
        rotation: 90
      })
    )

    // Add Label bullet
    series.bullets.push(function () {
      return am5.Bullet.new(root, {
        locationY: 1,
        sprite: am5.Label.new(root, {
          text: "{valueYWorking.formatNumber('#.')}",
          fill: root.interfaceColors.get('alternativeText'),
          fontSize: 14,
          fontFamily: 'Cygre-SemiBold',
          centerY: 0,
          centerX: am5.p50,
          populateText: true
        })
      })
    })

    // Set data
    const formatted = monthlyTrend?.map((item) => ({
      label: formatWeeklyLabel(item.label),
      value: item.value
    }))

    if (formatted?.length) {
      xAxis.data.setAll(formatted)
      series.data.setAll(formatted)
    }

    const updateLabelRotation = () => {
      const chartWidth = chart.root.dom.clientWidth

      if (chartWidth < 560) {
        // Not enough space: rotate
        xRenderer.labels.template.setAll({
          oversizedBehavior: 'rotate',
          rotation: -45,
          maxWidth: 60,
          textAlign: 'right'
        })
        series.columns.template.setAll({
          width: 30 // smaller bar width on small screens
        })
      } else {
        // Enough space: keep horizontal
        xRenderer.labels.template.setAll({
          oversizedBehavior: 'none',
          rotation: 0,
          textAlign: 'center'
        })
        series.columns.template.setAll({
          width: 40 // wider bar width on larger screens
        })
      }

      chart.appear(0, 0) // re-render smoothly
    }

    // Run once & on resize
    updateLabelRotation()
    window.addEventListener('resize', updateLabelRotation)

    // Animate on load
    series.appear(1000)
    chart.appear(1000, 100)

    // Cleanup resize & chart on unmount
    return () => {
      window.removeEventListener('resize', updateLabelRotation)
      root.dispose()
    }
  }, [])

  return <div ref={chartRef} style={{ width: '100%', height: '470px' }}></div>
}

export default MonthlyTrendChart
