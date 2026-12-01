import { useTranslation } from 'react-i18next'
import Image from 'next/image'
import styles from './Progress.module.scss'

import ScoreIcon from '../../../public/icons/Score.svg'
import RatingIcon from '../../../public/icons/Rating.svg'

import photo from '../../../public/images/avatar.jpg'
import { ProgressBar } from '@/components'

export const Progress = () => {
  const { t } = useTranslation()
  return (
    <div className={styles.progress}>
      <div className={styles.top}>
        <Image
          className={styles.image}
          src={photo}
          alt=''
          width={92}
          height={92}
        />
        <div className={styles.info}>
          <span>night_owl</span>
          <p>{t('128 дней с Codeby.Games')}</p>
        </div>
      </div>
      <div className={styles.data}>
        <div className={styles.item}>
          <ScoreIcon />
          <div className={styles.itemData}>
            <div>
              <span>{t('Заработано баллов')}</span>
              <span>5600</span>
            </div>
            <ProgressBar progress='50' />
          </div>
        </div>
        <div className={styles.item}>
          <RatingIcon />
          <div className={styles.itemData}>
            <div>
              <span>{t('Рейтинг')}</span>
              <span>6998</span>
            </div>
            <ProgressBar progress='100' />
          </div>
        </div>
      </div>
    </div>
  )
}
