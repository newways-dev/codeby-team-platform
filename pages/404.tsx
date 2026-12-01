import { useTranslation } from 'react-i18next'
import { withLayout } from '@/layout/Layout'
import styles from '../styles/NotFound.module.scss'
import Image from 'next/image'

import notFound from '../public/images/bg404.png'
import { Button } from '@/components'
import Link from 'next/link'

const NotFound = () => {
  const { t } = useTranslation()
  return (
    <div className={styles.notFound}>
      <Image src={notFound} alt='' />
      <span className={styles.title}>{t('Страница не найдена')}</span>
      <Link href='/'>
        <Button
          className={styles.button}
          variant='green'
          text={t('Вернуться на главную')}
        />
      </Link>
    </div>
  )
}

export default withLayout(NotFound)
