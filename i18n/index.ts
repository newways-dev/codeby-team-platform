import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { en } from './en'

export const LANGUAGES = ['en', 'ru'] as const
export type Language = (typeof LANGUAGES)[number]
export const STORAGE_KEY = 'codeby-language'

export const isLanguage = (value: unknown): value is Language =>
  LANGUAGES.includes(value as Language)

i18n.use(initReactI18next).init({
  // the server always renders English; the saved choice is applied in the browser
  lng: 'en',
  resources: { en: { translation: en }, ru: { translation: {} } },
  fallbackLng: false,
  returnNull: false,
  keySeparator: false,
  nsSeparator: false,
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
})

export default i18n
