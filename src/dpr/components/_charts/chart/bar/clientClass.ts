import { ChartConfiguration, ScriptableContext, TooltipItem } from 'chart.js'
import ChartVisualisation from '../clientClass'

class BarChartVisualisation extends ChartVisualisation {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  settings: Record<string, any> = {}
  chartData!: ChartConfiguration

  static override getModuleName() {
    return 'bar-chart'
  }

  override initialise() {
    this.setupCanvas()
    this.settings = this.initSettings()
    this.chartData = this.generateChartData(this.settings)
    this.initChart(this.chartData as ChartConfiguration<'bar'>)
  }

  initSettings() {
    return {
      toolTipOptions: this.setToolTipOptions(),
      datalabels: this.setDataLabels(),
    }
  }

  setToolTipOptions() {
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    const ctx = this
    return {
      callbacks: {
        title(context: TooltipItem<'bar'>[]) {
          const { label, dataset } = context[0]
          const { label: datasetLabel } = dataset
          const title = ctx.singleDataset ? `${label}` : `${datasetLabel}: ${label}`
          return title
        },
        label(context: TooltipItem<'bar'>) {
          const { label } = context
          const { data, label: legend } = context.dataset
          const value = `${data[context.dataIndex]}${ctx.suffix}`
          ctx.setHoverValue({ label, value, legend, ctx })
          return value
        },
      },
    }
  }

  private shouldDisplayDataLabel(context: ScriptableContext<'bar'>): boolean {
    const chart = context.chart
    const meta = chart.getDatasetMeta(context.datasetIndex)
    const element = meta.data[context.dataIndex]

    if (!element) {
      return false
    }

    const value = context.dataset.data[context.dataIndex]
    const text = `${value}${this.suffix}`
    const ctx = chart.ctx

    ctx.save()
    ctx.font = 'bold 16px sans-serif'

    const textWidth = ctx.measureText(text).width

    ctx.restore()

    const isHorizontal = chart.options.indexAxis === 'y'

    if (isHorizontal) {
      const { x, base } = element.getProps(['x', 'base'], true)
      const barLength = Math.abs(x - base)

      return barLength > textWidth + 8
    }

    const { y, base, width } = element.getProps(['y', 'base', 'width'], true) as {
      y: number
      base: number
      width: number
    }

    const barHeight = Math.abs(base - y)

    // Text must fit both horizontally and vertically
    return width > textWidth + 8 && barHeight > 16 + 8
  }

  setDataLabels() {
    return {
      color: '#FFF',
      display: (context: ScriptableContext<'bar'>) => this.shouldDisplayDataLabel(context),
      formatter: (value: string) => {
        return `${value}${this.suffix}`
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

export { BarChartVisualisation }
export default BarChartVisualisation
