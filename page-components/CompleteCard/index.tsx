import { useTranslation } from 'react-i18next'
import clsx from 'clsx'
import { DetailedHTMLProps, HTMLAttributes } from 'react'
import { Chart } from './Chart'
import RightArrow from '../../public/icons/RightArrow.svg'
import styles from './CompleteCard.module.scss'

export interface CompleteCardProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  title: string
  date: string
  value: number
}

export const CompleteCard = ({
  className,
  title,
  date,
  value,
}: CompleteCardProps) => {
  const { t } = useTranslation()
  return (
    <div className={clsx(styles.completeCard, className)}>
      <div className={styles.left}>
        <Chart value={value} />
        <div className={styles.info}>
          <p className={styles.title}>{t(title)}</p>
          <p className={styles.date}>{t(date)}</p>
        </div>
      </div>
      <RightArrow />
    </div>
  )
}
