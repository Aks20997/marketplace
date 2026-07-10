import { useLayoutEffect } from 'react'
import sharedScripts from '../scripts/sharedScripts.js'

// Kill every animation/trigger left over from the previous route so the
// attribute-driven "master" reveal engine can re-initialise cleanly on the
// next page. In the original multi-page site each navigation was a full page
// load; in this SPA we recreate that clean slate by hand.
function resetAnimationState() {
  if (window.ScrollTrigger) {
    window.ScrollTrigger.getAll().forEach((t) => t.kill())
  }
  if (window.gsap) {
    window.gsap.globalTimeline
      .getChildren(true, true, true)
      .forEach((t) => t.kill())
  }
  // The master orchestrator inits once per page and guards on these flags.
  window.__MASTER_GSAP__ = { booting: false, inited: false }
  window.__SIPLY_WHEEL__ = null
  const fouc = document.querySelector('style[data-gsap-fouc="true"]')
  if (fouc && fouc.parentNode) fouc.parentNode.removeChild(fouc)
}

/**
 * Runs the site-wide Webflow/GSAP interaction scripts plus any page-specific
 * ones, verbatim, after the page markup has been committed to the DOM.
 *
 * @param {Array<Function>} pageScripts extra script blocks for this route
 */
export function useWebflowPage(pageScripts = []) {
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    resetAnimationState()

    const blocks = [...sharedScripts, ...pageScripts]
    for (const run of blocks) {
      try {
        run()
      } catch (err) {
        // eslint-disable-next-line no-console
        console.error('[page-script]', err)
      }
    }

    // Recalculate trigger positions once fonts/images have settled, and give
    // ScrollTrigger a 1px scroll "kick" so reveals for elements already in the
    // viewport fire on load instead of waiting for the user's first scroll.
    const kick = () => {
      if (!window.ScrollTrigger) return
      window.ScrollTrigger.refresh()
      const y = window.scrollY
      window.scrollTo(0, y + 1)
      window.scrollTo(0, y)
    }
    const timers = [350, 1000, 2000].map((ms) => window.setTimeout(kick, ms))

    // Safety net: once animations have had time to run, force-reveal any
    // reveal-attributed element that is still hidden and sits within the first
    // ~1.4 viewports. This guarantees on-load content is never left invisible
    // (the "fonts not visible" case) while below-fold elements keep animating
    // in on scroll.
    const REVEAL_SELECTOR =
      '[fade-up],[scale-up],[scale-up-small],[scale-up-out],[slide-up],[slide-up-fast],' +
      '[slide-up-scale],[scale-bounce],[blur-in],[slide-in-left],[slide-in-right],' +
      '[slide-blur-fade-down],[fly-up-down],[words-slide-up],[letters-slide-up],' +
      '[chars-pop],[lines-drop],[text-split]'
    const safetyReveal = () => {
      const vh = window.innerHeight || 800
      document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
        const cs = window.getComputedStyle(el)
        const hidden = cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.05
        if (!hidden) return
        const top = el.getBoundingClientRect().top
        if (top < vh * 1.4) {
          el.style.visibility = 'visible'
          el.style.opacity = '1'
          el.style.filter = 'none'
        }
      })
    }
    timers.push(window.setTimeout(safetyReveal, 2600))

    return () => {
      timers.forEach((t) => window.clearTimeout(t))
      resetAnimationState()
    }
    // pageScripts is a stable module-level array per page, safe to depend on.
  }, [pageScripts])
}
