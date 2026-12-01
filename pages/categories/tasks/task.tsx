import { useTranslation } from 'react-i18next'
import { withLayout } from '@/layout/Layout'
import { categories } from '@/helpers/categories'
import { CategoryCard } from '@/page-components/Categories/CategoryCard'
import { TaskAddition, TaskDescription } from '@/page-components'
import styles from '../../../styles/Tasks.module.scss'

const Task = () => {
  const { t } = useTranslation()
  const task = categories[0]
  const files = ['calculator.zip', 'server.log', 'notes.txt']
  const help = [
    'Посмотрите, как сервер обрабатывает введённое выражение.',
    'Не все опасные функции отключены так надёжно, как кажется.',
  ]

  return (
    <div className={styles.task}>
      <CategoryCard
        type='user'
        image={task.image}
        title={task.title}
        desc={task.desc}
        value={task.value}
      />
      <div className={styles.cards}>
        <TaskDescription
          className={styles.desc}
          title={t('Безопасный калькулятор')}
          desc={t('Я вроде пофиксил уязвимости, что были в прошлой версии калькулятора...')}
          check
        />
        <TaskAddition
          className={styles.addition}
          timeLeft='05:00'
          files={files}
          help={help}
        />
      </div>
    </div>
  )
}

export default withLayout(Task)
