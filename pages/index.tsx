import { useTranslation } from 'react-i18next'
import { withLayout } from '@/layout/Layout'
import {
  Card,
  Complete,
  News,
  Progress,
  Teams,
  TopFifty,
  TopTen,
} from '@/page-components'
import clsx from 'clsx'
import styles from '../styles/Home.module.scss'

const Home = () => {
  const { t } = useTranslation()
  const complete = true

  return (
    <div className={styles.homeGrid}>
      <Card title={t('Прогресс')} className={styles.progress}>
        <Progress />
      </Card>
      <Card title={t('Последние новости')} className={styles.news}>
        <News />
      </Card>
      <Card title={t('Команда')} className={styles.teams}>
        <Teams />
      </Card>
      <Card title={t('Рейтинг Топ-10 участников')} className={styles.top10}>
        <TopTen />
      </Card>
      <Card title={t('Рейтинг Топ-50 участников')} className={styles.top50}>
        <TopFifty />
      </Card>
      <Card
        title={t('Выполнено заданий')}
        className={clsx(styles.complete, { [styles.noComplete]: !complete })}
      >
        <Complete />
      </Card>
    </div>
  )
}

export default withLayout(Home)
