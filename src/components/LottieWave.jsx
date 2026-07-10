import { useEffect, useRef } from 'react'
import lottie from 'lottie-web'

// Replaces Webflow's built-in Lottie loader (data-animation-type="lottie").
// Loads the same JSON from /documents and plays it as an SVG animation.
export default function LottieWave({
  src = '/documents/snaxx-red-wave-animation.json',
  className = 'wave-lottie-animation below footer',
  loop = true,
  autoplay = true,
  ...rest
}) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    const anim = lottie.loadAnimation({
      container: ref.current,
      renderer: 'svg',
      loop,
      autoplay,
      path: src,
    })
    return () => anim.destroy()
  }, [src, loop, autoplay])

  return <div ref={ref} className={className} {...rest} />
}
