import { Container } from '../ui/Container'
import { Eyebrow } from '../ui/Eyebrow'
import { how, methods } from '../content/site'
import styles from './HowItWorks.module.css'

/*
 * The three steps the rest of the page expands on, in the order you live them.
 * Each step is a link to its section, so the summary doubles as navigation.
 */
export function HowItWorks() {
  return (
    <section className={styles.band} id="how">
      <Container className={styles.inner}>
        <Eyebrow>{how.eyebrow}</Eyebrow>
        <h2 className={styles.heading}>{how.heading}</h2>
        <ol className={styles.steps}>
          {how.steps.map((step) => (
            <li key={step.n}>
              <a href={step.href} className={styles.step}>
                <span className={styles.n}>{step.n}</span>
                <span className={styles.title}>{step.title}</span>
                <span className={styles.body}>{step.body}</span>
                <span className={styles.more} aria-hidden="true">
                  See how ↓
                </span>
              </a>
            </li>
          ))}
        </ol>
        <p className={styles.methods}>Works for {listOf(methods)}.</p>
      </Container>
    </section>
  )
}

/** "a, b and c". */
function listOf(items: string[]): string {
  return items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}` : items.join('')
}
