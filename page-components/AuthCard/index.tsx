import { useTranslation } from 'react-i18next'
import { Button, Input, LanguageSwitcher } from '@/components'
import clsx from 'clsx'
import { DetailedHTMLProps, HTMLAttributes, useState } from 'react'
import Link from 'next/link'
import TgIcon from '../../public/icons/telegram.svg'
import Logo from '../../layout/Sidebar/icons/logo.svg'
import styles from './AuthCard.module.scss'

export interface AuthCardProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  type: 'login' | 'register' | 'password'
}

export const AuthCard = ({ type }: AuthCardProps) => {
  const { t } = useTranslation()
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [nickname, setNickname] = useState<string>('')

  return (
    <div className={styles.authCard}>
      <LanguageSwitcher className={styles.language} />
      <Link href='/' className={styles.logo} aria-label='Codeby Games'>
        <Logo />
      </Link>
      <span className={styles.title}>
        {type === 'login' && t('Войти с помощью')}
      </span>
      <span className={styles.title}>
        {type === 'register' && t('Зарегистрироваться с помощью')}
      </span>
      <span className={styles.title}>
        {type === 'password' && t('Выполните вход в аккаунт')}
      </span>
      <p className={styles.desc}>
        {type === 'password' && (
          <>
            <span>{t('Проверьте вашу почту.')}</span>
            <span>{t('Мы отправили вам новый пароль.')}</span>
            <span>{t('Введите его для входа в аккаунт.')}</span>
          </>
        )}
      </p>
      {type === 'login' && (
        <>
          <div className={styles.tegegram}>
            <TgIcon />
          </div>
          <span className={styles.or}>{t('ИЛИ')}</span>
        </>
      )}
      {type === 'register' && (
        <>
          <div className={styles.tegegram}>
            <TgIcon />
          </div>
          <span className={styles.or}>{t('ИЛИ')}</span>
        </>
      )}
      {type === 'register' && (
        <div className={styles.inputs}>
          <Input
            onChange={(e) => setNickname(e.currentTarget.value)}
            value={nickname}
            status={
              nickname === ''
                ? 'default'
                : nickname.length < 5
                ? 'false'
                : nickname.length > 4
                ? 'true'
                : 'default'
            }
            type='text'
            title={t('Никнейм')}
            placeholder={t('Введите ваш никнейм')}
          />
          <Input
            onChange={(e) => setEmail(e.currentTarget.value)}
            value={email}
            status={
              email === ''
                ? 'default'
                : email.length < 5
                ? 'false'
                : email.length > 4
                ? 'true'
                : 'default'
            }
            type='text'
            title='Email'
            placeholder={t('Введите ваш Email')}
          />
          <Input
            onChange={(e) => setPassword(e.currentTarget.value)}
            value={password}
            status={
              password === ''
                ? 'default'
                : password.length < 5
                ? 'false'
                : password.length > 4
                ? 'true'
                : 'default'
            }
            type='password'
            title={t('Пароль')}
            placeholder={t('Введите ваш пароль')}
          />
          <Button text={t('Зарегистрироваться')} variant='green' />
          <p>
            {t('У вас уже есть аккаунт?')}{' '}<Link href='/SignIn'>{t('Войти')}</Link>
          </p>
        </div>
      )}
      {type === 'login' && (
        <div className={styles.inputs}>
          <Input
            onChange={(e) => setEmail(e.currentTarget.value)}
            value={email}
            status={
              email === ''
                ? 'default'
                : email.length < 5
                ? 'false'
                : email.length > 4
                ? 'true'
                : 'default'
            }
            type='text'
            title='Email'
            placeholder={t('Введите ваш Email')}
          />
          <Input
            onChange={(e) => setPassword(e.currentTarget.value)}
            value={password}
            status={
              password === ''
                ? 'default'
                : password.length < 5
                ? 'false'
                : password.length > 4
                ? 'true'
                : 'default'
            }
            type='password'
            title={t('Пароль')}
            placeholder={t('Введите ваш пароль')}
          />
          <p>
            {t('Забыли пароль?')}{' '}<Link href='/restorePassword'>{t('Восстановить')}</Link>
          </p>
          <Button text={t('Войти')} variant='green' />
          <p>
            {t('У вас еще нет аккаунта?')}{' '}
            <Link href='/SignUp'>{t('Зарегистрироваться')}</Link>
          </p>
        </div>
      )}
      {type === 'password' && (
        <div className={styles.inputs}>
          <Input
            onChange={(e) => setEmail(e.currentTarget.value)}
            value={email}
            status={
              email === ''
                ? 'default'
                : email.length < 5
                ? 'false'
                : email.length > 4
                ? 'true'
                : 'default'
            }
            type='text'
            title='Email'
            placeholder={t('Введите ваш Email')}
          />
          <Input
            onChange={(e) => setPassword(e.currentTarget.value)}
            value={password}
            status={
              password === ''
                ? 'default'
                : password.length < 5
                ? 'false'
                : password.length > 4
                ? 'true'
                : 'default'
            }
            type='password'
            title={t('Пароль')}
            placeholder={t('Введите полученный пароль')}
          />
          <Button text={t('Войти')} variant='green' />
        </div>
      )}
    </div>
  )
}
