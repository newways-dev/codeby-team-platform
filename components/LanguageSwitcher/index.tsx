import clsx from 'clsx'
import { useTranslation } from 'react-i18next'
import { LANGUAGES, Language, STORAGE_KEY } from '@/i18n'
import styles from './LanguageSwitcher.module.scss'

export const LanguageSwitcher = ({ className }: { className?: string }) => {
  const { i18n } = useTranslation()

  const choose = (language: Language) => {
    i18n.changeLanguage(language)
    try {
      window.localStorage.setItem(STORAGE_KEY, language)
    } catch {
      // the choice is simply not remembered when storage is blocked
    }
  }

  return (
    <div
      className={clsx(styles.switcher, className)}
      role='group'
      aria-label='Language'
    >
      {LANGUAGES.map((language) => (
        <button
          key={language}
          type='button'
          aria-pressed={i18n.language === language}
          className={clsx({ [styles.active]: i18n.language === language })}
          onClick={() => choose(language)}
        >
          {language.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
