import { useTranslation } from 'react-i18next'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

export const Chart = () => {
  const { t } = useTranslation()
  const data = [
    { name: 'Янв', uv: 1900 },
    { name: 'Фев', uv: 2300 },
    { name: 'Мар', uv: 2000 },
    { name: 'Апр', uv: 2780 },
    { name: 'Май', uv: 2450 },
    { name: 'Июн', uv: 2900 },
    { name: 'Июл', uv: 3390 },
    { name: 'Авг', uv: 3490 },
    { name: 'Сен', uv: 3130 },
    { name: 'Окт', uv: 3600 },
    { name: 'Ноя', uv: 3890 },
    { name: 'Дек', uv: 4200 },
  ]

  return (
    <ResponsiveContainer width='100%' height={300}>
      <LineChart
        width={500}
        height={300}
        data={data.map((point) => ({ ...point, name: t(point.name) }))}
        margin={{
          top: 5,
          right: 16,
          left: 0,
          bottom: 5,
        }}
      >
        <XAxis dataKey='name' tick={{ fontSize: 13 }} interval='preserveStartEnd' />
        <YAxis width={44} tick={{ fontSize: 13 }} />
        <Tooltip
          itemStyle={{ fontSize: '16px' }}
          labelStyle={{ display: 'none' }}
          wrapperStyle={{
            outline: 'none',
            background: '#282c35',
            borderRadius: '7px',
          }}
          contentStyle={{
            backgroundColor: 'none',
            background: 'none',
            border: 0,
          }}
          cursor={{ fill: 'transparent' }}
        />
        <Line type='monotone' dataKey='uv' stroke='#9fef00' strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  )
}
