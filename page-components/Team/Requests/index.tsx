import { useTranslation } from 'react-i18next'
import { Button } from '@/components'
import styles from './Requests.module.scss'

export const Requests = () => {
  const { t } = useTranslation()
  return (
    <div className={styles.requests}>
      <div className={styles.request}>
        <span>{t('Имя пользователя')}</span>
        <div className={styles.buttons}>
          <Button variant='green' text={t('Принять')} />
          <Button variant='red' text={t('Отклонить')} />
        </div>
      </div>
      <div className={styles.request}>
        <span>{t('Имя пользователя')}</span>
        <div className={styles.buttons}>
          <Button variant='green' text={t('Принять')} />
          <Button variant='red' text={t('Отклонить')} />
        </div>
      </div>
      <div className={styles.request}>
        <span>{t('Имя пользователя')}</span>
        <div className={styles.buttons}>
          <Button variant='green' text={t('Принять')} />
          <Button variant='red' text={t('Отклонить')} />
        </div>
      </div>
      <div className={styles.request}>
        <span>{t('Имя пользователя')}</span>
        <div className={styles.buttons}>
          <Button variant='green' text={t('Принять')} />
          <Button variant='red' text={t('Отклонить')} />
        </div>
      </div>
    </div>
  )
}
