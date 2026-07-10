import { Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'

// Ported from reference/404.html — the LatPax "page not found" utility page.
export default function NotFound() {
  return (
    <Layout>
      <div className="utility-page-wrap">
        <div className="utility-page-content _404">
          <h1 className="h1-heading _404">Page Not Found</h1>
          <div className="paragraph">
            The page you are looking for doesn&#x27;t exist or has been moved
          </div>
          <div className="button-container inline-block">
            <Link to="/home-01" className="button utility _02 w-button">
              Go Home
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  )
}
