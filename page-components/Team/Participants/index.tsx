import { ParticipantCard } from '@/page-components/ParticipantCard'
import styles from './Participants.module.scss'

export const Participants = () => {
  return (
    <div className={styles.participants}>
      <ParticipantCard
        showRole
        nickname='Nickname'
        email='participant1@example.com'
        role='Создатель'
      />
      <ParticipantCard
        showRole
        nickname='Nickname'
        email='participant2@example.com'
        role='Участник'
      />
      <ParticipantCard
        showRole
        nickname='Nickname'
        email='participant3@example.com'
        role='Участник'
      />
      <ParticipantCard
        showRole
        nickname='Nickname'
        email='participant4@example.com'
        role='Участник'
      />
      <ParticipantCard
        showRole
        nickname='Nickname'
        email='participant5@example.com'
        role='Участник'
      />
    </div>
  )
}
