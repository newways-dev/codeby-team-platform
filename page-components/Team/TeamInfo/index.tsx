import { useTranslation } from 'react-i18next'
import { Card } from '@/page-components/Card'
import { Complete } from '@/page-components/Dashboard/Complete'
import { Info } from '@/page-components/Profile/Info'
import { Points, Progress, TopTen } from '@/page-components'
import styles from './Info.module.scss'

export const TeamInfo = () => {
  const { t } = useTranslation()
  return (
    <div className={styles.teamInfo}>
      <Card title={t('Прогресс команды')} className={styles.progress}>
        <Progress />
      </Card>
      <Card title={t('Описание')} className={styles.info}>
        <Info />
      </Card>
      <Card title={t('Выполнено заданий')} className={styles.complete}>
        <Complete />
      </Card>
      <Card title={t('Баллы')} className={styles.points}>
        <Points />
      </Card>
      <Card title={t('Рейтинг Топ-10 участников команды')} className={styles.topTen}>
        <TopTen />
      </Card>
    </div>
  )
}
