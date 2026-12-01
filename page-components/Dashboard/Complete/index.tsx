import { CompleteCard } from '@/page-components/CompleteCard'
import { completedTasks } from '@/helpers/demo'
import Link from 'next/link'
import styles from './Complete.module.scss'

export const Complete = () => {
  return (
    <div className={styles.complete}>
      {completedTasks.map((task) => (
        <Link href='/categories/tasks' key={task.title}>
          <CompleteCard title={task.title} date={task.date} value={task.value} />
        </Link>
      ))}
    </div>
  )
}
