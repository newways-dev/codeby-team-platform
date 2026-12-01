import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { Input } from '@/components/UI/Input'
import { Select } from '@/components/UI/Select'
import Close from '../../../public/icons/close-red.svg'
import { Card } from '@/page-components'
import { useDispatch } from 'react-redux'
import styles from './JoinTeam.module.scss'
import { setJoinTeam } from '@/redux/modal/slice'
import { Button } from '@/components/UI/Button'

export const JoinTeam = () => {
  const { t } = useTranslation()
  const teams = ['Red Pixels', 'Null Pointers', 'Packet Foxes']
  const [team, setTeam] = useState<string>(teams[0])
  const dispatch = useDispatch()

  return (
    <div className={styles.joinTeam}>
      <Card title={t('Вступить в команду')}>
        <div className={styles.fields}>
          <div>
            <p className={styles.title}>{t('Команда')}</p>
            <Select
              showTitle={false}
              type='select'
              title={t('Команда')}
              options={teams}
              placeholder={t('Выберите команду')}
              variant='gray'
              active={team}
              setActive={setTeam}
            />
          </div>
        </div>
        <Close
          onClick={() => dispatch(setJoinTeam(false))}
          className={styles.close}
        />
        <div className={styles.buttons}>
          <Button
            onClick={() => dispatch(setJoinTeam(false))}
            text={t('Войти', { context: 'team' })}
            variant='green'
          />
          <Button
            onClick={() => dispatch(setJoinTeam(false))}
            text={t('Отменить')}
            variant='red'
          />
        </div>
      </Card>
    </div>
  )
}
