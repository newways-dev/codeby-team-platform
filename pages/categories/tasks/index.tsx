import { withLayout } from '@/layout/Layout'
import styles from '../../../styles/Tasks.module.scss'
import { categories } from '@/helpers/categories'
import { tasks } from '@/helpers/demo'
import { CategoryCard } from '@/page-components/Categories/CategoryCard'
import { TaskCard } from '@/page-components'
import Link from 'next/link'

const Tasks = () => {
  const task = categories[0]

  return (
    <div className={styles.tasks}>
      <CategoryCard
        type='user'
        image={task.image}
        title={task.title}
        desc={task.desc}
        value={task.value}
      />
      <div className={styles.taskCards}>
        <Link href='/categories/tasks/task'>
          <TaskCard
            type='user'
            status='easy'
            title={tasks[0].title}
            desc={tasks[0].desc}
            check={true}
          />
        </Link>
        <Link href='/categories/tasks/task'>
          <TaskCard
            type='user'
            status='medium'
            title={tasks[1].title}
            desc={tasks[1].desc}
            check={false}
          />
        </Link>
        <Link href='/categories/tasks/task'>
          <TaskCard
            type='user'
            status='hard'
            title={tasks[2].title}
            desc={tasks[2].desc}
            check={false}
          />
        </Link>
      </div>
    </div>
  )
}

export default withLayout(Tasks)
