import { useTranslation } from 'react-i18next'
import { Card, ChartWithTags, PointsCard } from '@/page-components'
import styles from './AdminInfo.module.scss'

export const AdminInfo = () => {
  const { t } = useTranslation()
  return (
    <div className={styles.adminInfo}>
      <Card className={styles.tasks} title={t('Задания')}>
        <PointsCard value={49} title={t('Количество')} />
        <PointsCard className={styles.done} value={2791} title={t('Решено')} />
      </Card>
      <Card
        className={styles.tasksChart}
        title={t('Количество заданий по категориям')}
      >
        <ChartWithTags />
      </Card>
      <Card className={styles.points} title={t('Баллы')}>
        <PointsCard
          className={styles.totalPoints}
          title={t('Всего')}
          value={20800}
        />
        <PointsCard title={t('Заработано')} value={65645} />
      </Card>
      <Card
        className={styles.pointsChart}
        title={t('Количество баллов по категориям')}
      >
        <ChartWithTags />
      </Card>
      <Card className={styles.amount}>
        <PointsCard
          className={styles.totalUsers}
          title={t('Всего юзеров')}
          value={947}
        />
        <PointsCard title={t('Количество категорий')} value={9} />
      </Card>
    </div>
  )
}
