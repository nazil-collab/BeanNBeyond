import l01 from '../../assets/images/logo-letters/letter-01.png'
import l02 from '../../assets/images/logo-letters/letter-02.png'
import l03 from '../../assets/images/logo-letters/letter-03.png'
import l04 from '../../assets/images/logo-letters/letter-04.png'
import l05 from '../../assets/images/logo-letters/letter-05.png'
import l06 from '../../assets/images/logo-letters/letter-06.png'
import l07 from '../../assets/images/logo-letters/letter-07.png'
import l08 from '../../assets/images/logo-letters/letter-08.png'
import l09 from '../../assets/images/logo-letters/letter-09.png'
import l10 from '../../assets/images/logo-letters/letter-10.png'
import l11 from '../../assets/images/logo-letters/letter-11.png'
import { useApp } from '../../context/AppContext'
import { cn } from '../../utils/helpers'

// The logo, cut into its letters (x, y, w, h in logo pixels, 515 × 288).
// Each one is written in from left to right, like a pen moving across the page.
const W = 515
const H = 288
const letters = [
  { src: l01, x: 0, y: 0, w: 100, h: 123, delay: 300 },
  { src: l02, x: 103, y: 42, w: 76, h: 81, delay: 450 },
  { src: l03, x: 183, y: 42, w: 80, h: 81, delay: 600 },
  { src: l04, x: 259, y: 42, w: 87, h: 81, delay: 750 },
  { src: l05, x: 350, y: 26, w: 131, h: 128, delay: 1010, accent: true },
  { src: l06, x: 0, y: 138, w: 100, h: 122, delay: 1380 },
  { src: l07, x: 105, y: 178, w: 76, h: 82, delay: 1530 },
  { src: l08, x: 178, y: 178, w: 89, h: 110, delay: 1680 },
  { src: l09, x: 261, y: 178, w: 80, h: 83, delay: 1830 },
  { src: l10, x: 343, y: 179, w: 85, h: 81, delay: 1980 },
  { src: l11, x: 434, y: 146, w: 81, h: 114, delay: 2130 },
]

const pct = (v, total) => `${(v / total) * 100}%`

export default function Loader() {
  const { isLoading } = useApp()

  return (
    <div className={cn('loader', !isLoading && 'loader--done')} aria-hidden={!isLoading} role="status">
      <div className="loader__inner">
        <div className="loader__logo" role="img" aria-label="Bean N Beyond">
          {letters.map((l) => (
            <img
              key={l.src}
              src={l.src}
              alt=""
              className={cn('loader__letter', l.accent && 'loader__letter--accent')}
              style={{
                left: pct(l.x, W),
                top: pct(l.y, H),
                width: pct(l.w, W),
                height: pct(l.h, H),
                '--d': `${l.delay}ms`,
              }}
            />
          ))}
        </div>
        <p className="loader__text script">go beyond</p>
      </div>
    </div>
  )
}
