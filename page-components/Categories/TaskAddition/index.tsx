import { useTranslation } from 'react-i18next'
import clsx from 'clsx'
import { DetailedHTMLProps, HTMLAttributes } from 'react'
import { Card } from '@/page-components/Card'
import styles from './TaskAddition.module.scss'
import { Button, Select } from '@/components'
import Link from 'next/link'

export interface TaskAdditionProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  timeLeft: string
  help: string[]
  files: string[]
}

export const TaskAddition = ({
  className,
  timeLeft,
  help,
  files,
}: TaskAdditionProps) => {
  const { t } = useTranslation()
  return (
    <div className={clsx(styles.taskAddition, className)}>
      <Card title={t('До перезагрузки задания')}>
        <div className={styles.timeLeft}>
          <span>{timeLeft}</span>
        </div>
        <Select
          type='dropdown'
          variant='gray'
          showTitle
          className={styles.files}
          title={t('Файлы')}
          options={files}
        />
        <div className={styles.help}>
          {help.map((item, index) => (
            <Select
              type='dropdown'
              variant='gray'
              showTitle
              key={index}
              title={t('Подсказка №{{number}}', { number: index + 1 })}
              options={Array(item)}
            />
          ))}
        </div>
        <Link href='/categories'>
          <Button variant='white' text={t('Вернуться к категориям')} />
        </Link>
      </Card>
    </div>
  )
}
