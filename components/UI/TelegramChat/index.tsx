import { useTranslation } from 'react-i18next'
import clsx from 'clsx'
import { DetailedHTMLProps, HTMLAttributes } from 'react'
import Telegram from '../../../public/icons/telegram.svg'
import styles from './TelegramChat.module.scss'

export interface TelegramChatProps
  extends DetailedHTMLProps<
    HTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  > {
  variant: 'open' | 'closed'
}

export const TelegramChat = ({ className, variant }: TelegramChatProps) => {
  const { t } = useTranslation()
  return (
    <button
      className={clsx(
        className,
        clsx(
          variant === 'open' && styles.button,
          variant === 'closed' && styles.miniButton
        )
      )}
    >
      {variant === 'open' && <p>{t('Чат Telegram')}</p>}
      <Telegram />
    </button>
  )
}
