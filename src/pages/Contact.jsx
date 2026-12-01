import { LuMapPin, LuInstagram, LuClock, LuPhone, LuArrowUpRight } from 'react-icons/lu'
import { PageHeader } from '../components/common/SectionHeading'
import Button from '../components/common/Button'
import { siteInfo } from '../data/navigation'
import { instagramUrl, mapsUrl, telUrl, delay } from '../utils/helpers'
import night from '../assets/images/gallery-night.jpg'
import hero from '../assets/images/hero-image.jpg'

export default function Contact() {
  const cards = [
    {
      icon: LuMapPin,
      title: 'Visit us',
      lines: [`${siteInfo.area}, ${siteInfo.city}`, siteInfo.region],
      action: { label: 'Open in Maps', href: mapsUrl() },
    },
    {
      icon: LuInstagram,
      title: 'Say hello',
      lines: [`@${siteInfo.instagram}`, 'DMs open for table plans & questions'],
      action: { label: 'Message on Instagram', href: instagramUrl() },
    },
    {
      icon: siteInfo.phone ? LuPhone : LuClock,
      title: siteInfo.phone ? 'Call us' : 'Hours',
      lines: siteInfo.phone ? [siteInfo.phone, siteInfo.hours] : [siteInfo.hours, 'Perfect for late-night plans'],
      action: siteInfo.phone ? { label: 'Call now', href: telUrl() } : null,
    },
  ]

  return (
    <>
      <PageHeader
        eyebrow="get in touch"
        title="Come say hi"
        text="Planning a hangout, a birthday table or just a late coffee? Here’s how to find us."
        image={night}
      />

      <section className="section contact">
        <div className="container contact__grid">
          {cards.map((card, i) => (
            <article className="contact-card" key={card.title} data-reveal="up" style={delay(i, 120)}>
              <span className="contact-card__icon">
                <card.icon aria-hidden="true" />
              </span>
              <h2>{card.title}</h2>
              {card.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
              {card.action && (
                <a className="contact-card__link" href={card.action.href} target="_blank" rel="noreferrer">
                  {card.action.label} <LuArrowUpRight aria-hidden="true" />
                </a>
              )}
            </article>
          ))}
        </div>

        <div className="container">
          <a className="map-card" href={mapsUrl()} target="_blank" rel="noreferrer" data-reveal="clip">
            <img src={hero} alt="" aria-hidden="true" />
            <span className="map-card__pin" aria-hidden="true">
              <LuMapPin />
            </span>
            <span className="map-card__label">
              <strong>Bean N Beyond</strong>
              <span>
                {siteInfo.area}, {siteInfo.city} · Tap for directions
              </span>
            </span>
          </a>
        </div>
      </section>
    </>
  )
}
