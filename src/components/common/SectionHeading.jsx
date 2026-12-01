import { cn } from '../../utils/helpers'

export default function SectionHeading({ eyebrow, title, text, align = 'left', light = false }) {
  return (
    <header className={cn('heading', `heading--${align}`, light && 'heading--light')}>
      {eyebrow && (
        <p className="heading__eyebrow" data-reveal="up">
          {eyebrow}
        </p>
      )}
      <h2 className="heading__title" data-reveal="up" style={{ '--d': '80ms' }}>
        {title}
      </h2>
      {text && (
        <p className="heading__text" data-reveal="up" style={{ '--d': '160ms' }}>
          {text}
        </p>
      )}
    </header>
  )
}

/** Banner used at the top of inner pages. */
export function PageHeader({ eyebrow, title, text, image }) {
  return (
    <section className="page-header">
      {image && <img className="page-header__bg" src={image} alt="" aria-hidden="true" />}
      <div className="page-header__inner container">
        {eyebrow && <p className="script page-header__eyebrow">{eyebrow}</p>}
        <h1 className="page-header__title">
          {title.split(' ').map((word, i) => (
            <span className="word" key={i}>
              <span style={{ '--d': `${200 + i * 90}ms` }}>{word}</span>
            </span>
          ))}
        </h1>
        {text && <p className="page-header__text">{text}</p>}
      </div>
      <div className="stripes stripes--bottom" aria-hidden="true">
        <span /><span /><span /><span />
      </div>
    </section>
  )
}
