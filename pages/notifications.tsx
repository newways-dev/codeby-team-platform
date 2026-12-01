import { useTranslation } from 'react-i18next'
import { withLayout } from '@/layout/Layout'
import { notifications } from '@/helpers/demo'
import styles from '../styles/Notifications.module.scss'

import Icon from '../public/icons/time.svg'

const Notifications = () => {
  const { t } = useTranslation()
  return (
    <div className={styles.notifications}>
      {notifications.map((item) => (
        <div className={styles.notification} key={item.text}>
          <span>{t(item.text)}</span>
          <div className={styles.time}>
            <Icon />
            {t(item.time)}
          </div>
        </div>
      ))}
    </div>
  )
}

export default withLayout(Notifications)
