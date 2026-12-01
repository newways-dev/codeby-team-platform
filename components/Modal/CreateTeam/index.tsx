import { useTranslation } from 'react-i18next'
import { Button } from '@/components/UI/Button'
import { Input } from '@/components/UI/Input'
import { Card } from '@/page-components'
import { setCreateTeam } from '@/redux/modal/slice'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import styles from './CreateTeam.module.scss'

export const CreateTeam = () => {
  const { t } = useTranslation()
  const [name, setName] = useState<string>('')
  const [desc, setDesc] = useState<string>('')
  const dispatch = useDispatch()

  return (
    <div className={styles.createTeam}>
      <Card
        desc={t('Создайте свою команду для совместного решения заданий')}
        title={t('Создать команду')}
      >
        <div className={styles.fields}>
          <Input
            title={t('Название')}
            value={name}
            status='default'
            onChange={(e) => setName(e.currentTarget.value)}
            placeholder={t('Введите название команды')}
            type='text'
          />
          <Input
            title={t('Описание')}
            value={desc}
            status='default'
            onChange={(e) => setDesc(e.currentTarget.value)}
            placeholder={t('Введите описание команды')}
            type='textarea'
          />
        </div>
        <div className={styles.buttons}>
          <Button
            onClick={() => dispatch(setCreateTeam(false))}
            text={t('Добавить')}
            variant='green'
          />
          <Button
            onClick={() => dispatch(setCreateTeam(false))}
            text={t('Отменить')}
            variant='red'
          />
        </div>
      </Card>
    </div>
  )
}
