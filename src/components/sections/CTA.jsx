import { LuMapPin, LuInstagram } from 'react-icons/lu'
import Button from '../common/Button'
import { siteInfo } from '../../data/navigation'
import { instagramUrl, mapsUrl } from '../../utils/helpers'

export default function CTA() {
  return (
    <section className="cta">
      <div className="stripes stripes--cta" aria-hidden="true" data-reveal="stripes">
        <span /><span /><span /><span /><span /><span />
      </div>
      <div className="container cta__inner">
        <p className="script cta__eyebrow" data-reveal="up">
          see you tonight
        </p>
        <h2 className="cta__title" data-reveal="up" style={{ '--d': '100ms' }}>
          Pull up a chair. Go beyond.
        </h2>
        <p className="cta__text" data-reveal="up" style={{ '--d': '200ms' }}>
          Find us in {siteInfo.area}, {siteInfo.city} — {siteInfo.hours.toLowerCase()}.
        </p>
        <div className="cta__actions" data-reveal="up" style={{ '--d': '300ms' }}>
          <Button href={mapsUrl()} variant="light" icon={LuMapPin}>
            Get directions
          </Button>
          <Button href={instagramUrl()} variant="outline-light" icon={LuInstagram}>
            Message us
          </Button>
        </div>
      </div>
    </section>
  )
}
