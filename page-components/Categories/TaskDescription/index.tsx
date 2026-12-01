import { useTranslation } from 'react-i18next'
import clsx from 'clsx'
import Image from 'next/image'
import { Button, Check, Input } from '@/components'
import { DetailedHTMLProps, HTMLAttributes, useState } from 'react'
import image from '../../../public/images/categories/1.png'
import styles from './TaskDescription.module.scss'

export interface TaskDescriptionProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  title: string
  desc: string
  check: boolean
}

export const TaskDescription = ({
  className,
  title,
  desc,
  check,
}: TaskDescriptionProps) => {
  const { t } = useTranslation()
  const [flag, setFlag] = useState('')

  return (
    <div className={clsx(styles.taskDescription, className)}>
      <div className={styles.top}>
        <Image src={image} alt='' />
        <Check check={check} />
      </div>
      <p className={styles.title}>{t(title)}</p>
      <p className={styles.desc}>{t(desc)}</p>
      <div className={styles.flag}>
        <div className={styles.inputContainer}>
          <Input
            value={flag}
            onChange={(e) => setFlag(e.currentTarget.value)}
            status='default'
            placeholder={t('Введите флаг')}
            type='text'
            className={styles.input}
          />
          <button>{t('Отправить флаг')}</button>
        </div>
      </div>
      <div className={styles.info}>
        <p>
          {t('Награда за выполнение:')}{' '}<span>{t('500 баллов')}</span>
        </p>
        <p>
          IP: <span>203.0.113.10:10003</span>
        </p>
      </div>
    </div>
  )
}
