import { LuArrowLeft } from 'react-icons/lu'
import Button from '../components/common/Button'

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="container notfound__inner">
        <p className="notfound__code" aria-hidden="true">
          4<span className="script">n</span>4
        </p>
        <h1>This table is empty</h1>
        <p>The page you’re looking for has wandered off. Let’s get you back to the good stuff.</p>
        <Button to="/" icon={LuArrowLeft}>
          Back home
        </Button>
      </div>
    </section>
  )
}
