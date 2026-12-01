import { useTranslation } from 'react-i18next'
import { Button } from '@/components'
import { setCreateTeam, setJoinTeam } from '@/redux/modal/slice'
import { useDispatch } from 'react-redux'
import styles from './NoTeam.module.scss'

export const NoTeam = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()

  return (
    <div className={styles.noTeam}>
      <p className={styles.title}>{t('Вы не состоите в команде')}</p>
      <p className={styles.desc}>
        {t('Создайте свою команду и пригласите в нее своих друзей или вступите по приглашению')}
      </p>
      <div className={styles.buttons}>
        <Button
          onClick={() => dispatch(setCreateTeam(true))}
          text={t('Создать команду')}
          variant='green'
        />
        <Button
          onClick={() => dispatch(setJoinTeam(true))}
          text={t('Вступить в команду')}
          variant='white'
        />
      </div>
    </div>
  )
}
