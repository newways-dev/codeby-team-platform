import styles from './Info.module.scss'

export const Info = () => {
  return (
    <div className={styles.info}>
      <p className={styles.about}>
        Занимаюсь веб-безопасностью и криптографией. Решаю задания по вечерам,
        а после разбираю их вместе с командой Red Pixels.
      </p>
      <div className={styles.contacts}>
        <p>
          <span>Полное имя:</span> Alex Morgan
        </p>
        <p>
          <span>GitHub:</span> github.com/example
        </p>
        <p>
          <span>Telegram:</span> @example_user
        </p>
        <p>
          <span>Email:</span> alex@example.com
        </p>
      </div>
    </div>
  )
}
