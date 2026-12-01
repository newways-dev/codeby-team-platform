import { withLayout } from '@/layout/Layout'
import { NewsCard } from '@/page-components'
import { news } from '@/helpers/demo'
import styles from '../styles/News.module.scss'

const News = () => {
  return (
    <div className={styles.news}>
      {news.map((item) => (
        <NewsCard
          key={item.title}
          title={item.title}
          published={item.published}
          tags={item.tags}
          news={item.items}
          color='black'
        />
      ))}
    </div>
  )
}

export default withLayout(News)
