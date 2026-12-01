import { useTranslation } from 'react-i18next'
import clsx from 'clsx'
import { TaskStatus } from '@/types/task'
import { DetailedHTMLProps, HTMLAttributes } from 'react'
import styles from './Status.module.scss'

export interface StatusProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  status: TaskStatus
}

export const Status = ({ className, status }: StatusProps) => {
  const { t } = useTranslation()
  switch (status) {
    case 'easy':
      return (
        <div className={clsx(className, styles.status, styles.easy)}>
          <span>{t('Лёгкий')}</span>
        </div>
      )
    case 'medium':
      return (
        <div className={clsx(className, styles.status, styles.medium)}>
          <span>{t('Средний')}</span>
        </div>
      )
    case 'hard':
      return (
        <div className={clsx(className, styles.status, styles.hard)}>
          <span>{t('Сложный')}</span>
        </div>
      )
    default:
      return <></>
  }
}
