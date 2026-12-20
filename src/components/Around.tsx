import { Container } from '../ui/Container'
import { Eyebrow } from '../ui/Eyebrow'
import { around } from '../content/site'
import styles from './Around.module.css'

/*
 * Gear upkeep and activity, side by side and smaller than the loop's rows:
 * they round out the app rather than being the reason to get it.
 */
export function Around() {
  return (
    <Container className={styles.section} id="around">
      <Eyebrow>{around.eyebrow}</Eyebrow>
      <h2 className={styles.heading}>{around.heading}</h2>
      <div className={styles.grid}>
        {around.cards.map((card) => (
          <article key={card.title} className={styles.card}>
            <h3 className={styles.title}>{card.title}</h3>
            <p className={styles.body}>{card.body}</p>
            <div className={styles.shot}>
              <img src={card.image.src} alt={card.image.alt} loading="lazy" decoding="async" />
            </div>
          </article>
        ))}
      </div>
    </Container>
  )
}
