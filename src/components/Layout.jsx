import Nav from './Nav.jsx'
import Footer from './Footer.jsx'
import { useWebflowPage } from '../lib/useWebflowPage.js'

// Wraps every page: fixed nav, the page body (which keeps its own
// `.page-wrapper`), then the shared footer. `pageScripts` is the array of
// page-specific animation blocks exported from src/scripts/pages/<page>.js.
export default function Layout({ pageScripts = [], children }) {
  useWebflowPage(pageScripts)
  return (
    <>
      <Nav />
      {children}
      <Footer />
    </>
  )
}
