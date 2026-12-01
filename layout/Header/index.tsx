import { useTranslation } from 'react-i18next'
import clsx from 'clsx'
import { DetailedHTMLProps, HTMLAttributes } from 'react'
import {
  LanguageSwitcher,
  Profile,
  MobileMenu,
  MobileSearch,
  Notification,
  Search,
} from '@/components'
import Menu from '../../public/icons/menu.svg'
import BellCircle from '../../public/icons/bell-circle.svg'
import styles from './Header.module.scss'
import { selectMenu } from '@/redux/mobileMenu/selector'
import Telegram from '../../public/icons/telegram.svg'
import { useDispatch, useSelector } from 'react-redux'
import { setOpen } from '@/redux/mobileMenu/slice'
import { useRouter } from 'next/router'
import Link from 'next/link'

export interface HeaderProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {}

export const Header = ({ className }: HeaderProps) => {
  const { t } = useTranslation()
  const { openMenu } = useSelector(selectMenu)
  const dispatch = useDispatch()
  const { route } = useRouter()

  return (
    <header className={clsx(styles.header, className)}>
      <div className={styles.wrapper}>
        <span className={styles.title}>
          {route === '/' && t('Скорборд')}
          {route === '/news' && t('Новости')}
          {route === '/categories' && t('Категории')}
          {route === '/profile' && t('Профиль')}
          {route === '/settings' && t('Настройки')}
          {route === '/admin' && t('Панель администратора')}
          {route === '/team' && t('Команда')}
          {route === '/notifications' && t('Уведомления')}
        </span>
        <p></p>
        <Menu
          className={styles.menu}
          onClick={() => dispatch(setOpen(!openMenu))}
        />
        {openMenu && <MobileMenu className={styles.mobileMenu} />}
        <div className={styles.options}>
          <div className={styles.rightWrapper}>
            <LanguageSwitcher />
            <Link href='/notifications'>
              <div className={styles.notification}>
                <Notification />
                <BellCircle className={styles.circle} />
              </div>
            </Link>
            <Profile className={styles.profile} />
          </div>
        </div>
      </div>
    </header>
  )
}
