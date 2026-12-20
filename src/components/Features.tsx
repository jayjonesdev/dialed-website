import { Container } from '../ui/Container'
import { Eyebrow } from '../ui/Eyebrow'
import { PhoneShot } from '../ui/PhoneShot'
import { cx } from '../ui/cx'
import { dialInCard, features, recipeFacets, type FeatureExtra } from '../content/site'
import styles from './Features.module.css'

function Extra({ kind }: { kind: FeatureExtra }) {
  switch (kind) {
    case 'facets':
      return (
        <div className={styles.facets}>
          {recipeFacets.map((facet) => (
            <div key={facet.label} className={styles.facet}>
              <div className={styles.facetLabel}>{facet.label}</div>
              <div className={styles.facetValue}>{facet.value}</div>
            </div>
          ))}
        </div>
      )

    case 'dialin':
      return (
        <div className={styles.callout}>
          <div className={styles.calloutHead}>
            <span className={styles.calloutLabel}>{dialInCard.label}</span>
            <span className={styles.calloutPill}>{dialInCard.pill}</span>
          </div>
          <p className={styles.calloutBody}>{dialInCard.body}</p>
        </div>
      )

    case null:
      return null
  }
}

export function Features() {
  return (
    <Container id="features">
      {features.map((feature) => (
        <section key={feature.id} id={feature.id} className={styles.row}>
          <div>
            <Eyebrow>{feature.eyebrow}</Eyebrow>
            <h2 className={styles.heading}>{feature.heading}</h2>
            <p className={styles.body}>{feature.body}</p>
            <Extra kind={feature.extra} />
          </div>
          <PhoneShot
            src={feature.image.src}
            alt={feature.image.alt}
            className={cx(feature.imageSide === 'left' && styles.imageLeft)}
          />
        </section>
      ))}
    </Container>
  )
}
