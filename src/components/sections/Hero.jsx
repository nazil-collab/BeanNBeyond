import { LuArrowRight, LuMapPin } from 'react-icons/lu'
import heroImage from '../../assets/images/hero-image.jpg'
import Button from '../common/Button'
import { useScroll } from '../../hooks/useScroll'
import { siteInfo } from '../../data/navigation'
import { mapsUrl } from '../../utils/helpers'

const lines = ['Fresh flavours', 'Cool sips', 'Warm ambience']
const marquee = ['Coffee', 'Burgers', 'Sandwiches', 'Shakes', 'Mojitos', 'Late nights', 'Good company']

export default function Hero() {
  const scrollY = useScroll()
  const offset = Math.min(scrollY, 900)

  return (
    <section className="hero">
      <div className="hero__media" style={{ transform: `translate3d(0, ${offset * 0.35}px, 0)` }}>
        <img src={heroImage} alt="Bean N Beyond café lit up at night in Thurakkal, Kondotty" />
      </div>
      <div className="hero__shade" aria-hidden="true" />

      <div className="hero__content container" style={{ opacity: 1 - offset / 700 }}>
        <p className="hero__eyebrow script">Let’s have some</p>
        <h1 className="hero__title">
          {lines.map((line, i) => (
            <span className="line" key={line}>
              <span style={{ '--d': `${300 + i * 140}ms` }}>{line}</span>
            </span>
          ))}
        </h1>
        <p className="hero__text">
          A cozy café in {siteInfo.area}, {siteInfo.city} for coffee, burgers, shakes and long
          late-night conversations.
        </p>
        <div className="hero__actions">
          <Button to="/menu" icon={LuArrowRight}>
            See the menu
          </Button>
          <Button href={mapsUrl()} variant="light" icon={LuMapPin}>
            Get directions
          </Button>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span />
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...marquee, ...marquee].map((item, i) => (
            <span key={i}>
              {item} <em>n</em>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
