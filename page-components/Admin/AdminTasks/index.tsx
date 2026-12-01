import { TaskCard } from '@/page-components/Categories/TaskCard'
import { tasks } from '@/helpers/demo'
import styles from './AdminTasks.module.scss'

export const AdminTasks = () => {
  return (
    <div className={styles.adminTasks}>
      {tasks.map((task, index) => (
        <TaskCard
          key={task.title}
          className={styles.card}
          title={task.title}
          desc={task.desc}
          type='admin'
          category='Администрирование'
          idNumber={22 + index}
        />
      ))}
    </div>
  )
}
