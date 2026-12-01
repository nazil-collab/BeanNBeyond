import { Link } from 'react-router-dom'
import { LuInstagram, LuMapPin, LuClock, LuPhone } from 'react-icons/lu'
import logo from '../../assets/images/logo.png'
import { navLinks, siteInfo } from '../../data/navigation'
import { currentYear, instagramUrl, mapsUrl, telUrl } from '../../utils/helpers'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="stripes" aria-hidden="true">
        <span /><span /><span /><span />
      </div>
      <div className="footer__inner container">
        <div className="footer__brand">
          <img src={logo} alt="Bean N Beyond" className="footer__logo" />
          <p className="script footer__tag">{siteInfo.tagline}</p>
        </div>

        <div className="footer__col">
          <h3>Explore</h3>
          <ul>
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h3>Visit</h3>
          <ul>
            <li>
              <a href={mapsUrl()} target="_blank" rel="noreferrer">
                <LuMapPin aria-hidden="true" /> {siteInfo.area}, {siteInfo.city}
              </a>
            </li>
            <li>
              <span>
                <LuClock aria-hidden="true" /> {siteInfo.hours}
              </span>
            </li>
            {siteInfo.phone && (
              <li>
                <a href={telUrl()}>
                  <LuPhone aria-hidden="true" /> {siteInfo.phone}
                </a>
              </li>
            )}
          </ul>
        </div>

        <div className="footer__col">
          <h3>Follow</h3>
          <ul>
            <li>
              <a href={instagramUrl()} target="_blank" rel="noreferrer">
                <LuInstagram aria-hidden="true" /> @{siteInfo.instagram}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="footer__copy container">
        © {currentYear()} {siteInfo.name}. Fresh flavours · Cool sips · Warm ambience.
      </p>
    </footer>
  )
}
