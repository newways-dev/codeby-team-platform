import { withLayout } from '@/layout/Layout'
import { notifications } from '@/helpers/demo'
import styles from '../styles/Notifications.module.scss'

import Icon from '../public/icons/time.svg'

const Notifications = () => {
  return (
    <div className={styles.notifications}>
      {notifications.map((item) => (
        <div className={styles.notification} key={item.text}>
          <span>{item.text}</span>
          <div className={styles.time}>
            <Icon />
            {item.time}
          </div>
        </div>
      ))}
    </div>
  )
}

export default withLayout(Notifications)
