import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import Loader from '../common/Loader'
import { useApp } from '../../context/AppContext'
import { useReveal } from '../../hooks/useScroll'

export default function Layout() {
  const { pathname } = useLocation()
  const { isLoading, closeMenu } = useApp()

  // New page: jump to top and close the mobile menu.
  useEffect(() => {
    window.scrollTo(0, 0)
    closeMenu()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])

  useReveal(`${pathname}-${isLoading}`)

  return (
    <>
      <Loader />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main" key={pathname} className={isLoading ? 'page page--waiting' : 'page'}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
