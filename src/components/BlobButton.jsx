import { Link } from 'react-router-dom'
import GooFilter from './GooFilter.jsx'

// Faithful port of the Webflow "blob button". The shared blob script (block 0)
// drives the gooey hover by querying .blob-button / .blob-button-blobs /
// .blob-button-blob / .button-text-01 — so this markup keeps those classes.
//
// Props:
//   to        internal route (renders a react-router <Link>)
//   href      external / "#" link (renders a plain <a>)
//   header    add the "header" size modifier used in the nav
//   color     blob + text colour class, e.g. "red" (default red)
//   arrow     append the right-arrow image (standalone CTA style)
//   empty     add the "empty" modifier used by nav buttons
//   className extra classes on the wrapper
export default function BlobButton({
  to,
  href = '#',
  header = false,
  color = 'red',
  arrow = false,
  empty = false,
  className = '',
  children,
  ...rest
}) {
  const colorClass = color ? ` ${color}` : ''
  const inner = (
    <>
      <div className={`blob-button-inner${empty ? ' empty' : ''}`}>
        <div className="blob-button-blobs">
          <div className={`blob-button-blob _01${colorClass}`} />
          <div className={`blob-button-blob _02${colorClass}`} />
          <div className={`blob-button-blob _03${colorClass}`} />
          <div className={`blob-button-blob _04${colorClass}`} />
        </div>
      </div>
      <GooFilter wrapClass={arrow ? 'goo-svg-for-button' : 'button-goo-svg'} />
      <div className={`button-text-01${colorClass}`}>{children}</div>
      {arrow && (
        <img
          loading="lazy"
          src="/images/snaxx-arrow-right.svg"
          alt=""
          className="right-arrow-button"
        />
      )}
    </>
  )

  const cls = `blob-button${header ? ' header' : ''} w-inline-block${
    className ? ` ${className}` : ''
  }`

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {inner}
      </Link>
    )
  }
  return (
    <a href={href} className={cls} {...rest}>
      {inner}
    </a>
  )
}
