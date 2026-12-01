import { useTranslation } from 'react-i18next'
import styles from './Badge.module.scss'
import { DetailedHTMLProps, HTMLAttributes } from 'react'

export interface BadgeProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  title: string
}

export const Badge = ({ className, title }: BadgeProps) => {
  const { t } = useTranslation()
  return (
    <div className={styles.badge}>
      <p>{t(title)}</p>
    </div>
  )
}
