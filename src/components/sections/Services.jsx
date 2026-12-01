import { LuCoffee, LuSandwich, LuCupSoda, LuCookie, LuArrowRight } from 'react-icons/lu'
import SectionHeading from '../common/SectionHeading'
import Button from '../common/Button'
import { offerings } from '../../data/services'
import { delay } from '../../utils/helpers'

const icons = { coffee: LuCoffee, sandwich: LuSandwich, soda: LuCupSoda, cookie: LuCookie }

export default function Services() {
  return (
    <section className="section services">
      <div className="container">
        <div className="services__head">
          <SectionHeading
            eyebrow="From our counter"
            title="What we serve"
            text="Simple favourites, done well — from the first coffee of the evening to the last shake of the night."
            light
          />
          <div data-reveal="up" style={delay(2)}>
            <Button to="/menu" variant="light" icon={LuArrowRight}>
              Full menu
            </Button>
          </div>
        </div>

        <div className="services__grid">
          {offerings.map((item, i) => {
            const Icon = icons[item.icon] ?? LuCoffee
            return (
              <article className="service-card" key={item.id} data-reveal="up" style={delay(i, 110)}>
                <span className="service-card__icon">
                  <Icon aria-hidden="true" />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
