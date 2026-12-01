import { NewsCard } from '@/page-components/NewsCard'
import { news } from '@/helpers/demo'
import styles from './AdminNews.module.scss'

export const AdminNews = () => {
  return (
    <div className={styles.adminNews}>
      {news.map((item) => (
        <NewsCard
          key={item.title}
          title={item.title}
          published={item.published}
          tags={item.tags}
          news={item.items}
          settings
          color='black'
          className={styles.card}
        />
      ))}
    </div>
  )
}
