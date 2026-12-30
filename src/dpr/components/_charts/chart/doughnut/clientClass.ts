import Chart, { ChartConfiguration, ScriptableContext, TooltipItem } from 'chart.js/auto'
import ChartVisualisation from '../clientClass'

class DoughnutChartVisualisation extends ChartVisualisation {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  settings: Record<string, any> = {}
  chartData!: ChartConfiguration

  static override getModuleName() {
    return 'doughnut-chart'
  }

  override initialise() {
    this.setupCanvas()
    this.settings = this.initSettings()
    this.chartData = this.generateChartData(this.settings)
    this.initChart(this.chartData as ChartConfiguration<'doughnut'>)
  }

  initSettings() {
    return {
      options: this.setOptions(),
      datalabels: this.setDataLabels(),
      pluginsOptions: this.setPluginsOptions(),
      toolTipOptions: this.setToolTipOptions(),
      plugins: this.setPlugins(),
    }
  }

  setOptions() {
    const cutoutValue = this.chartParams['datasets'].length === 1 ? '50%' : '20%'
    return {
      cutout: cutoutValue,
    }
  }

  setPluginsOptions() {
    return {
      legend: {
        display: true,
        position: 'bottom',
      },
    }
  }

  setPlugins() {
    const plugins = []
    if (this.chartParams['datasets'].length === 1 && !this.isPercentage()) {
      plugins.push(this.setCentralText())
    }
    return plugins
  }

  setCentralText() {
    return {
      // Put the total in the center of the donut
      id: 'text',
      beforeDraw(chart: Chart) {
        const { ctx } = chart

        const meta = chart.getDatasetMeta(0)
        const arc = meta.data[0]

        if (!arc) return

        const { x, y } = arc.getProps(['x', 'y'], true)
        const total = chart.data.datasets[0].data.reduce<number>((a, c) => a + Number(c), 0)
        const text: string = total?.toString() || ''

        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'

        // Total value
        ctx.font = '100 2.5em GDS Transport'
        ctx.fillStyle = '#505a5f'
        ctx.fillText(text, x, y)

        // Total label
        ctx.font = '100 1em GDS Transport'
        ctx.fillText('Total', x, y + 30)
      },
    }
  }

  setToolTipOptions() {
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    const ctx = this
    return {
      callbacks: {
        title(context: TooltipItem<'doughnut'>[]) {
          const { label, dataset } = context[0]
          const { label: datasetLabel } = dataset
          const title = ctx.singleDataset ? `${label}` : `${datasetLabel}: ${label}`
          return title
        },
        label(context: TooltipItem<'doughnut'>) {
          const { label, parsed: value, dataset } = context
          const { label: legend } = dataset
          const dataArr = dataset.data

          let toolipValue = `${value}${ctx.suffix}`

          if (!ctx.isPercentage) {
            const val = dataArr.reduce((sum, d) => sum + Number(d), 0)
            const percentage = `${((value * 100) / val).toFixed(2)}%`
            toolipValue = ctx.singleDataset
              ? `${toolipValue} (${percentage})`
              : `${legend}: ${toolipValue} (${percentage})`
            ctx.setHoverValue({ label, value: toolipValue, legend, ctx })
          } else {
            toolipValue = `${toolipValue}`
            ctx.setHoverValue({ label, value: toolipValue, legend, ctx })
          }

          return toolipValue
        },
      },
    }
  }

  setDataLabels() {
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    const ctx = this
    return {
      textAlign: 'center',
      color: '#FFF',
      display: (context: ScriptableContext<'doughnut'>) => {
        const { dataset, dataIndex, chart } = context
        const value = dataset.data[dataIndex]
        const total = dataset.data.reduce((a, c) => a + c, 0)
        const percentage = (value / total) * 100

        if (percentage <= 4) {
          return false
        }

        const arc = context.chart.getDatasetMeta(context.datasetIndex).data[context.dataIndex]
        const { innerRadius, outerRadius } = arc.getProps(['innerRadius', 'outerRadius'], true)
        const ringThickness = outerRadius - innerRadius

        const label = context.dataset.label ?? ''
        const lines = [`${value}${this.suffix}`, label].filter(Boolean)

        chart.ctx.save()
        chart.ctx.font = 'bold 16px GDS Transport'
        const widestLine = Math.max(...lines.map(line => chart.ctx.measureText(String(line)).width))
        chart.ctx.restore()

        return widestLine <= ringThickness
      },
      formatter: (value: string, context: ScriptableContext<'doughnut'>) => {
        const { dataset } = context
        const label = ctx.singleDataset
          ? `${value}${this.suffix}`
          : `${value}${this.suffix}
${dataset.label}`

        return label
      },
      labels: {
        title: {
          font: {
            weight: 'bold',
            size: 16,
            color: '#FFF',
          },
        },
      },
    }
  }
}

export { DoughnutChartVisualisation }
export default DoughnutChartVisualisation
