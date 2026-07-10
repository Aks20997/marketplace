// The hidden SVG goo <filter> that the blob buttons apply via
// `style.filter = "url(#goo)"` in the shared blob script. Rendered inside every
// BlobButton, exactly as in the Webflow export.
export default function GooFilter({ wrapClass = 'button-goo-svg' }) {
  return (
    <div className={`${wrapClass} w-embed`}>
      <svg xmlns="http://www.w3.org/2000/svg" className="u-goo-svg">
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0
                0 1 0 0 0
                0 0 1 0 0
                0 0 0 28 -10"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
    </div>
  )
}
