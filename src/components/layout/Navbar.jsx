import { Link, NavLink } from 'react-router-dom'
import { LuMenu, LuX, LuMapPin } from 'react-icons/lu'
import logo from '../../assets/images/logo.png'
import { navLinks } from '../../data/navigation'
import { useApp } from '../../context/AppContext'
import { useScroll } from '../../hooks/useScroll'
import { cn, mapsUrl } from '../../utils/helpers'

export default function Navbar() {
  const scrollY = useScroll()
  const { menuOpen, toggleMenu, closeMenu } = useApp()

  return (
    <header className={cn('nav', scrollY > 40 && 'nav--scrolled', menuOpen && 'nav--open')}>
      <div className="nav__inner container">
        <Link to="/" className="nav__logo" onClick={closeMenu} aria-label="Bean N Beyond home">
          <img src={logo} alt="Bean N Beyond" />
        </Link>

        <nav className="nav__links" aria-label="Main">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) => cn('nav__link', isActive && 'is-active')}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <a className="nav__cta" href={mapsUrl()} target="_blank" rel="noreferrer">
          <LuMapPin aria-hidden="true" /> Find us
        </a>

        <button
          type="button"
          className="nav__toggle"
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <LuX /> : <LuMenu />}
        </button>
      </div>

      <div id="mobile-menu" className="mobile-menu" aria-hidden={!menuOpen} inert={!menuOpen}>
        <nav aria-label="Mobile">
          {navLinks.map((link, i) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              onClick={closeMenu}
              style={{ '--i': i }}
              className={({ isActive }) => cn('mobile-menu__link', isActive && 'is-active')}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <p className="mobile-menu__foot script">go beyond</p>
      </div>
    </header>
  )
}
