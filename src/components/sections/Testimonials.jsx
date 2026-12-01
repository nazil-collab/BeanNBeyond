import { LuInstagram } from 'react-icons/lu'
import SectionHeading from '../common/SectionHeading'
import Button from '../common/Button'
import { testimonials } from '../../data/services'
import { siteInfo } from '../../data/navigation'
import { instagramUrl, delay } from '../../utils/helpers'

export default function Testimonials() {
  // No reviews added yet: invite guests to share their visit instead.
  if (!testimonials.length) {
    return (
      <section className="section guestwall">
        <div className="container guestwall__inner" data-reveal="up">
          <span className="guestwall__mark script" aria-hidden="true">
            n
          </span>
          <SectionHeading
            eyebrow="Guest wall"
            title="Your night out could be here"
            text={`Had a good evening with us? Tag @${siteInfo.instagram} in your story — we love sharing our guests’ favourite moments.`}
            align="center"
          />
          <div data-reveal="up" style={delay(3)}>
            <Button href={instagramUrl()} variant="light" icon={LuInstagram}>
              Tag us on Instagram
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section testimonials">
      <div className="container">
        <SectionHeading eyebrow="Kind words" title="What our guests say" align="center" />
        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <figure className="quote-card" key={t.name + i} data-reveal="up" style={delay(i, 120)}>
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                <strong>{t.name}</strong>
                {t.source && <span>{t.source}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
