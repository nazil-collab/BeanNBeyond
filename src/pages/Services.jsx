import { useState } from 'react'
import { PageHeader } from '../components/common/SectionHeading'
import CTA from '../components/sections/CTA'
import { menu, menuIsSample } from '../data/services'
import { cn, delay } from '../utils/helpers'
import lamps from '../assets/images/gallery-lamps.jpg'

export default function Services() {
  const [active, setActive] = useState(menu[0].id)
  const category = menu.find((c) => c.id === active) ?? menu[0]

  const onKeyDown = (e) => {
    const i = menu.findIndex((c) => c.id === active)
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = menu[(i + step + menu.length) % menu.length]
    setActive(next.id)
    document.getElementById(`tab-${next.id}`)?.focus()
  }

  return (
    <>
      <PageHeader
        eyebrow="the menu"
        title="Fresh flavours, cool sips"
        text="Coffee, burgers, sandwiches, shakes and snacks — made for sharing."
        image={lamps}
      />

      <section className="section menu">
        <div className="container">
          <div className="menu__tabs" role="tablist" aria-label="Menu categories" onKeyDown={onKeyDown}>
            {menu.map((c) => (
              <button
                key={c.id}
                id={`tab-${c.id}`}
                type="button"
                role="tab"
                aria-selected={c.id === active}
                aria-controls="menu-panel"
                tabIndex={c.id === active ? 0 : -1}
                className={cn('menu__tab', c.id === active && 'is-active')}
                onClick={() => setActive(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${category.id}`} className="menu__panel" key={category.id}>
            <h2 className="menu__heading">{category.label}</h2>
            <ul className="menu__list">
              {category.items.map((item, i) => (
                <li className="menu-item" key={item.name} style={delay(i, 70)}>
                  <div className="menu-item__row">
                    <h3>{item.name}</h3>
                    <span className="menu-item__dots" aria-hidden="true" />
                    {item.price != null && <span className="menu-item__price">₹{item.price}</span>}
                  </div>
                  <p>{item.desc}</p>
                </li>
              ))}
            </ul>
          </div>

          {menuIsSample && (
            <p className="menu__note">Sample menu — update items and prices in src/data/services.js.</p>
          )}
        </div>
      </section>
      <CTA />
    </>
  )
}
