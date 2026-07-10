// Global animation bootstrap.
//
// The reference site (a Webflow export) ships its interactions as inline
// <script> blocks that reference GSAP, its plugins and jQuery as *globals*
// (e.g. `gsap.registerPlugin(ScrollTrigger)`, `$(".nav-wrapper")`) and queue
// their work through `window.Webflow.push(fn)`.
//
// We keep those scripts verbatim (see src/scripts/*) and only need to make the
// same globals available and give `Webflow.push` real behaviour. Assigning to
// `window.X` promotes `X` to a readable global identifier, so the untouched
// scripts resolve `gsap`, `ScrollTrigger`, `$`, ... exactly as they did before.
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Draggable } from 'gsap/Draggable'
import { InertiaPlugin } from 'gsap/InertiaPlugin'
import { Flip } from 'gsap/Flip'
import { SplitText } from 'gsap/SplitText'
import $ from 'jquery'

gsap.registerPlugin(ScrollTrigger, Draggable, InertiaPlugin, Flip, SplitText)

if (typeof window !== 'undefined') {
  window.gsap = gsap
  window.ScrollTrigger = ScrollTrigger
  window.Draggable = Draggable
  window.InertiaPlugin = InertiaPlugin
  window.Flip = Flip
  window.SplitText = SplitText
  window.jQuery = window.$ = $

  // Minimal stand-in for the Webflow runtime: the scripts only use
  // `Webflow.push(fn)` to defer work until "ready". We render markup before
  // running the scripts, so "ready" is simply "now" — run immediately.
  const queue = window.Webflow || []
  queue.push = function push(fn) {
    if (typeof fn !== 'function') return
    try {
      fn()
    } catch (err) {
      // A single broken interaction must never take down the page.
      // eslint-disable-next-line no-console
      console.error('[webflow-script]', err)
    }
  }
  window.Webflow = queue
}

export { gsap, ScrollTrigger, Draggable, InertiaPlugin, Flip, SplitText, $ }
