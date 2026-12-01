import { useTranslation } from 'react-i18next'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { topFifty } from '@/helpers/topFifrty'

export const Chart = () => {
  const { t } = useTranslation()
  const data = topFifty.slice(0, 10).map((player) => ({
    name: player.login,
    score: Number(player.score.replace(/\s/g, '')),
  }))

  return (
    <ResponsiveContainer width='100%' height={260}>
      <BarChart
        width={300}
        height={200}
        data={data}
        margin={{
          top: 5,
          right: 8,
          left: 0,
          bottom: 5,
        }}
        barSize={16}
      >
        <XAxis
          dataKey='name'
          tick={{ fontSize: 11 }}
          interval={0}
          angle={-30}
          textAnchor='end'
          height={64}
        />
        <YAxis width={52} tick={{ fontSize: 12 }} />
        <Tooltip
          itemStyle={{ fontSize: '16px' }}
          labelStyle={{ fontSize: '13px' }}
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
        <Bar dataKey='score' name={t('Баллы')} fill='#9fef00' radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
