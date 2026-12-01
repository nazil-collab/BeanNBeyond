import { Link } from 'react-router-dom'
import { cn } from '../../utils/helpers'

/**
 * Button that renders as an internal <Link> (to), external <a> (href) or <button>.
 * variant: 'solid' | 'outline' | 'light'
 */
export default function Button({ to, href, variant = 'solid', icon: Icon, className, children, ...rest }) {
  const classes = cn('btn', `btn--${variant}`, className)
  const content = (
    <>
      <span className="btn__label">{children}</span>
      {Icon && <Icon className="btn__icon" aria-hidden="true" />}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noreferrer" {...rest}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  )
}
