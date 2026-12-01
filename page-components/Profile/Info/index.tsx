import { useTranslation } from 'react-i18next'
import styles from './Info.module.scss'

export const Info = () => {
  const { t } = useTranslation()
  return (
    <div className={styles.info}>
      <p className={styles.about}>
        {t('Занимаюсь веб-безопасностью и криптографией. Решаю задания по вечерам, а после разбираю их вместе с командой Red Pixels.')}
      </p>
      <div className={styles.contacts}>
        <p>
          <span>{t('Полное имя:')}</span> Alex Morgan
        </p>
        <p>
          <span>GitHub:</span> github.com/example
        </p>
        <p>
          <span>Telegram:</span> @example_user
        </p>
        <p>
          <span>Email:</span> alex@example.com
        </p>
      </div>
    </div>
  )
}
