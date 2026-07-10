import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

// Side-effect import: exposes gsap / plugins / jQuery / Webflow shim as globals
// before any page script runs. Must come first.
import './lib/gsapBootstrap.js'

// Reference stylesheets, in Webflow's original cascade order, then our overrides.
import './styles/normalize.css'
import './styles/webflow.css'
import './styles/as-cool-site-a858ab.webflow.css'
import './styles/overrides.css'

import App from './App.jsx'

// NOTE: StrictMode is intentionally omitted. The pages run Webflow's original
// imperative animation scripts (SplitText, GSAP, jQuery) verbatim after mount;
// those mutate the DOM and are not idempotent, so StrictMode's deliberate
// double-invocation of effects would split already-split text and garble the
// hero. Route changes still remount fresh DOM, so reveals stay clean.
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)
