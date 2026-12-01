import { useTranslation } from 'react-i18next'
import clsx from 'clsx'
import { withLayout } from '@/layout/Layout'
import {
  Activity,
  Card,
  Complete,
  Info,
  Points,
  Progress,
} from '@/page-components'
import styles from '../styles/Profile.module.scss'

const Profile = () => {
  const { t } = useTranslation()
  const complete = true

  return (
    <div className={styles.profile}>
      <Card title={t('Мой прогресс')} className={styles.progress}>
        <Progress />
      </Card>
      <Card title={t('Информация')} className={styles.info}>
        <Info />
      </Card>
      <Card
        title={t('Выполнено заданий')}
        className={clsx(styles.complete, { [styles.noComplete]: !complete })}
      >
        <Complete />
      </Card>
      <Card title={t('Мои баллы')} className={styles.points}>
        <Points />
      </Card>
      <Card title={t('Активность')} className={styles.activity}>
        <Activity />
      </Card>
    </div>
  )
}

export default withLayout(Profile)
