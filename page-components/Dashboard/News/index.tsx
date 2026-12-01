import { NewsCard } from '@/page-components/NewsCard'
import { news } from '@/helpers/demo'
import styles from './News.module.scss'

export const News = () => {
  return (
    <div className={styles.news}>
      {news.slice(0, 2).map((item) => (
        <NewsCard
          key={item.title}
          title={item.title}
          published={item.published}
          tags={item.tags}
          news={item.items}
          color='gray'
          className={styles.card}
        />
      ))}
    </div>
  )
}
