'use client'
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, Title, Tooltip, Legend, ArcElement,
} from 'chart.js'
import { Bar, Doughnut } from 'react-chartjs-2'
import { formatCurrency } from '@/lib/utils'

ChartJS.register(
  CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, Title, Tooltip, Legend, ArcElement
)

const monthLabels: Record<string, string> = {
  '01': 'Jan', '02': 'Fev', '03': 'Mar', '04': 'Abr', '05': 'Mai', '06': 'Jun',
  '07': 'Jul', '08': 'Ago', '09': 'Set', '10': 'Out', '11': 'Nov', '12': 'Dez',
}

interface ChartData {
  [key: string]: { entradas: number; saidas: number }
}

interface FinanceChartProps {
  chartData?: ChartData
  totalEntradas?: number
  totalSaidas?: number
}

export function RevenueBarChart({ chartData = {} }: { chartData: ChartData }) {
  const labels = Object.keys(chartData).map(k => monthLabels[k.split('-')[1]] || k)
  const entradas = Object.values(chartData).map(v => v.entradas)
  const saidas = Object.values(chartData).map(v => v.saidas)

  return (
    <Bar
      data={{
        labels,
        datasets: [
          {
            label: 'Receitas',
            data: entradas,
            backgroundColor: 'rgba(196, 163, 90, 0.8)',
            borderColor: '#C4A35A',
            borderWidth: 2,
            borderRadius: 6,
          },
          {
            label: 'Despesas',
            data: saidas,
            backgroundColor: 'rgba(143, 188, 143, 0.8)',
            borderColor: '#8FBC8F',
            borderWidth: 2,
            borderRadius: 6,
          },
        ],
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', labels: { font: { family: 'Lato', size: 12 } } },
          tooltip: {
            callbacks: {
              label: ctx => `${ctx.dataset.label}: ${formatCurrency(ctx.raw as number)}`,
            },
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: v => formatCurrency(Number(v)),
              font: { size: 11 },
            },
            grid: { color: 'rgba(0,0,0,0.05)' },
          },
          x: { grid: { display: false } },
        },
      }}
    />
  )
}

export function FinanceSummaryDoughnut({ totalEntradas = 0, totalSaidas = 0 }: FinanceChartProps) {
  const lucro = Math.max(0, totalEntradas - totalSaidas)

  return (
    <Doughnut
      data={{
        labels: ['Receitas', 'Despesas', 'Lucro Líquido'],
        datasets: [{
          data: [totalEntradas, totalSaidas, lucro],
          backgroundColor: ['rgba(196, 163, 90, 0.85)', 'rgba(239, 68, 68, 0.7)', 'rgba(143, 188, 143, 0.85)'],
          borderColor: ['#C4A35A', '#EF4444', '#8FBC8F'],
          borderWidth: 2,
          hoverOffset: 8,
        }],
      }}
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { font: { family: 'Lato', size: 12 }, padding: 16 } },
          tooltip: {
            callbacks: {
              label: ctx => `${ctx.label}: ${formatCurrency(ctx.raw as number)}`,
            },
          },
        },
        cutout: '65%',
      }}
    />
  )
}
