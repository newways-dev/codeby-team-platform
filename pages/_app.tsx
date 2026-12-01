import type { AppProps } from 'next/app'
import { useEffect } from 'react'
import '@/styles/globals.scss'

import { store } from '../redux/store'
import { Provider } from 'react-redux'
import i18n, { STORAGE_KEY, isLanguage } from '@/i18n'

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    const keepPageLanguage = (language: string) => {
      document.documentElement.lang = language
    }
    i18n.on('languageChanged', keepPageLanguage)

    // a link such as ?lng=ru wins over the saved choice
    let saved: string | null = new URLSearchParams(window.location.search).get('lng')
    try {
      saved = saved || window.localStorage.getItem(STORAGE_KEY)
    } catch {
      // storage is blocked: stay with the default
    }
    if (isLanguage(saved) && saved !== i18n.language) i18n.changeLanguage(saved)
    else keepPageLanguage(i18n.language)

    return () => {
      i18n.off('languageChanged', keepPageLanguage)
    }
  }, [])

  return (
    <Provider store={store}>
      <Component {...pageProps} />
    </Provider>
  )
}
