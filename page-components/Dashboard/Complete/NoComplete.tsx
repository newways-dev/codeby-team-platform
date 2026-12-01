import { useTranslation } from 'react-i18next'
import Icon from '../../../public/icons/no-complete.svg'
import styles from './NoComplete.module.scss'

export const NoComplete = () => {
  const { t } = useTranslation()
  return (
    <div className={styles.noComplete}>
      <Icon />
      <p className={styles.title}>{t('Вы еще не выполняли задания!')}</p>
      <p className={styles.desc}>
        {t('Здесь будут отображаться выполненные вами задания')}
      </p>
    </div>
  )
}
