import { LuMapPin, LuArrowRight } from 'react-icons/lu'
import ambience from '../../assets/videos/ambience.mp4'
import SectionHeading from '../common/SectionHeading'
import Button from '../common/Button'
import { siteInfo } from '../../data/navigation'
import { delay, prefersReducedMotion } from '../../utils/helpers'

const pillars = [
  { title: 'Fresh flavours', text: 'Burgers, sandwiches and snacks made to order, every time.' },
  { title: 'Cool sips', text: 'Coffee, thick shakes and bright coolers for every mood.' },
  { title: 'Warm ambience', text: 'Brick, warm lamps, green corners and a late-night glow.' },
]

export default function About({ full = false }) {
  return (
    <section className="section about">
      <div className="container about__grid">
        <div className="about__media">
          <figure className="about__photo" data-reveal="clip">
            <video
              src={ambience}
              autoPlay={!prefersReducedMotion()}
              muted
              loop
              playsInline
              preload="auto"
              controls={prefersReducedMotion()}
              aria-label="Short video walking through Bean N Beyond at night"
            />
          </figure>
          <p className="about__badge" data-reveal="pop" style={{ '--d': '500ms' }}>
            <LuMapPin aria-hidden="true" />
            <span>
              {siteInfo.area}
              <small>{siteInfo.city}</small>
            </span>
          </p>
        </div>

        <div className="about__body">
          <SectionHeading
            eyebrow="Let’s have some"
            title="Bean story"
            text="Bean N Beyond is a cozy café-style restaurant in Kondotty, known for its relaxed ambience, late-night vibe and a variety of snacks, beverages and fast food."
          />
          <p className="about__text" data-reveal="up" style={delay(3)}>
            With modern interiors and a comfortable hangout space, it’s where friends meet up after
            class, after work, or just because. Come for the coffee, burgers, sandwiches and shakes
            — stay for the atmosphere.
          </p>
          {!full && (
            <div data-reveal="up" style={delay(4)}>
              <Button to="/about" variant="outline" icon={LuArrowRight}>
                Our story
              </Button>
            </div>
          )}
        </div>
      </div>

      {full && (
        <div className="container pillars">
          {pillars.map((p, i) => (
            <article className="pillar" key={p.title} data-reveal="up" style={delay(i, 120)}>
              <span className="pillar__num script">{['one', 'two', 'three'][i]}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
