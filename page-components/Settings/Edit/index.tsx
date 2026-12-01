import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import styles from './Edit.module.scss'
import { Input } from '@/components'

import Upload from '../../../public/icons/upload.svg'

export const Edit = () => {
  const { t } = useTranslation()
  const [name, setName] = useState<string>('')
  const [telegram, setTelegram] = useState<string>('')
  const [nickname, setNickname] = useState<string>('')
  const [github, setGithub] = useState<string>('')
  const [about, setAbout] = useState<string>('')

  return (
    <>
      <div className={styles.edit}>
        <span>{t('Изображение профиля')}</span>
        <div>
          <Upload />
          <span>{t('Загрузите иконку')}</span>
        </div>
      </div>
      <div className={styles.inputs}>
        <Input
          onChange={(e) => setName(e.currentTarget.value)}
          value={name}
          status={
            name === ''
              ? 'default'
              : name.length < 5
              ? 'false'
              : name.length > 4
              ? 'true'
              : 'default'
          }
          className={styles.name}
          title={t('Полное имя')}
          placeholder={t('Пожалуйста, введите свое полное имя')}
          type='text'
        />
        <Input
          onChange={(e) => setTelegram(e.currentTarget.value)}
          value={telegram}
          status={
            telegram === ''
              ? 'default'
              : telegram.length < 5
              ? 'false'
              : telegram.length > 4
              ? 'true'
              : 'default'
          }
          className={styles.telegram}
          title='Telegram:'
          placeholder={t('Вставьте ссылку')}
          type='text'
        />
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
          className={styles.nickname}
          title={t('Никнейм')}
          placeholder={t('Пожалуйста, введите свой никнейм')}
          type='text'
        />
        <Input
          onChange={(e) => setGithub(e.currentTarget.value)}
          value={github}
          status={
            github === ''
              ? 'default'
              : github.length < 5
              ? 'false'
              : github.length > 4
              ? 'true'
              : 'default'
          }
          className={styles.github}
          title='GitHub:'
          placeholder={t('Вставьте ссылку')}
          type='text'
        />
        <Input
          onChange={(e) => setAbout(e.currentTarget.value)}
          value={about}
          status='default'
          className={styles.about}
          title={t('Обо мне')}
          placeholder={t('Напишите здесь свою биографию, например, ваши хобби, интересы и т.д.')}
          type='textarea'
        />
      </div>
    </>
  )
}
