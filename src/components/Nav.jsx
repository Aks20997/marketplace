import { Link } from 'react-router-dom'
import BlobButton from './BlobButton.jsx'
import GooFilter from './GooFilter.jsx'
import PAX from '../data/pax.js'

// The six Webflow grid-placement ids for the flavors-dropdown cards, in order.
const FLAVOR_GRID_IDS = [
  'w-node-b80fa347-d4b3-0ab6-00b4-80ff1c67c7b1-1c67c79e',
  'w-node-b80fa347-d4b3-0ab6-00b4-80ff1c67c7bd-1c67c79e',
  'w-node-b80fa347-d4b3-0ab6-00b4-80ff1c67c7c9-1c67c79e',
  'w-node-b80fa347-d4b3-0ab6-00b4-80ff1c67c7d5-1c67c79e',
  'w-node-b80fa347-d4b3-0ab6-00b4-80ff1c67c7e1-1c67c79e',
  'w-node-b80fa347-d4b3-0ab6-00b4-80ff1c67c7ed-1c67c79e',
]

// Faithful port of the Webflow nav. The flavors dropdown now shows the six
// LatPax pax; the cart markup is preserved (hidden until opened, as before).
export default function Nav() {
  return (
    <nav className="nav-wrapper">
      <div className="nav-contain">
        <div id="w-node-b80fa347-d4b3-0ab6-00b4-80ff1c67c7a0-1c67c79e" className="nav-block left">
          <div className="nav-dropdown-products">
            <a href="#" className="blob-button header flavors w-inline-block">
              <div className="toggle nav-flavors" />
              <div className="blob-button-inner empty">
                <div className="blob-button-blobs">
                  <div className="blob-button-blob _01 red" />
                  <div className="blob-button-blob _02 red" />
                  <div className="blob-button-blob _03 red" />
                  <div className="blob-button-blob _04 red" />
                </div>
              </div>
              <GooFilter />
              <div className="button-text-01 red">Pax</div>
            </a>
          </div>
          <div className="nav-list">
            <div className="list-container">
              <div className="nav-dropdown-background" />
              <div className="list-wrapper">
                {PAX.map((pack, i) => (
                  <div
                    key={pack.slug}
                    id={FLAVOR_GRID_IDS[i]}
                    className="flavor-grid-block"
                  >
                    <div className="nav-product-card">
                      <div className="w-dyn-list">
                        <div role="list" className="w-dyn-items">
                          <div role="listitem" className="w-dyn-item">
                            <Link
                              to={`/pack/${pack.slug}`}
                              className="flavor-image-wrapper w-inline-block"
                            >
                              <div className="flavor-title-nav">{pack.name}</div>
                              <div className="chip-flavor-inner-wrapper">
                                <img
                                  loading="eager"
                                  src={pack.image}
                                  alt={`${pack.name} — ${pack.tag}`}
                                  className="content-image _100-full"
                                />
                              </div>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="button-container-03 header shop-now-nav">
            <BlobButton to="/shop" header empty color="red">
              Shop now
            </BlobButton>
          </div>
        </div>
        <div id="w-node-b80fa347-d4b3-0ab6-00b4-80ff1c67c804-1c67c79e" className="nav-block middle">
          <Link to="/" className="w-inline-block" aria-label="LatPax home">
            LatPax
          </Link>
        </div>
        <div id="w-node-ca71fa54-dba2-557f-c315-daa01bafdbc7-1c67c79e" className="nav-block right">
          <div className="nav-block-menu">
            <a href="#" className="nav-hamburger-wrap w-inline-block">
              <div className="nav-hamburger-base">
                <div className="nav-main-text">Menu</div>
                <div className="nav-main-text close">Close</div>
              </div>
            </a>
          </div>
          <div
            data-open-product=""
            data-wf-cart-type="rightSidebar"
            data-wf-cart-query=""
            data-wf-page-link-href-prefix=""
            data-wf-cart-duration="400"
            className="w-commerce-commercecartwrapper cart"
            data-node-type="commerce-cart-wrapper"
          >
            <a
              className="w-commerce-commercecartopenlink cart-button w-inline-block"
              role="button"
              aria-haspopup="dialog"
              aria-label="Open cart"
              data-node-type="commerce-cart-open-link"
              href="#"
            >
              <img
                loading="lazy"
                src="/images/cart-icon.svg"
                alt="LatPax cart icon."
                className="cart-icon"
              />
              <div className="w-commerce-commercecartopenlinkcount cart-quantity">
                0
              </div>
            </a>
            <div
              className="w-commerce-commercecartcontainerwrapper w-commerce-commercecartcontainerwrapper--cartType-rightSidebar cart-wrapper u-hidden"
              data-node-type="commerce-cart-container-wrapper"
            >
              <div
                data-node-type="commerce-cart-container"
                role="dialog"
                className="w-commerce-commercecartcontainer cart-container"
              >
                <div className="w-commerce-commercecartheader cart-top-header">
                  <div className="text-block-02">Your Cart</div>
                  <a
                    className="w-commerce-commercecartcloselink close-button w-inline-block"
                    role="button"
                    aria-label="Close cart"
                    data-node-type="commerce-cart-close-link"
                  >
                    <svg
                      className="cart-x-icon"
                      width="16px"
                      height="16px"
                      viewBox="0 0 16 16"
                    >
                      <g
                        stroke="none"
                        strokeWidth="1"
                        fill="none"
                        fillRule="evenodd"
                      >
                        <g fillRule="nonzero" fill="#333333">
                          <polygon points="6.23223305 8 0.616116524 13.6161165 2.38388348 15.3838835 8 9.76776695 13.6161165 15.3838835 15.3838835 13.6161165 9.76776695 8 15.3838835 2.38388348 13.6161165 0.616116524 8 6.23223305 2.38388348 0.616116524 0.616116524 2.38388348 6.23223305 8" />
                        </g>
                      </g>
                    </svg>
                  </a>
                </div>
                <div className="w-commerce-commercecartformwrapper cart-form-wrapper">
                  <div className="w-commerce-commercecartemptystate">
                    <div aria-label="This cart is empty" aria-live="polite">
                      No items found.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="menu-wrap">
        <div className="menu-base" />
        <div className="menu-contain">
          <Link to="/" className="menu-link">
            Home
          </Link>
          <Link to="/pack/adobe-pack" className="menu-link">
            Product Page
          </Link>
          <Link to="/about" className="menu-link">
            About
          </Link>
          <Link to="/shop" className="menu-link">
            Shop All
          </Link>
          <Link to="/contact" className="menu-link">
            Contact
          </Link>
          <div className="nav-line" />
          <div className="social-group main header">
            <a href="#" className="social-link w-inline-block">
              <img
                width="16"
                height="30"
                alt=""
                src="/images/snaxx-brand-letter-c.svg"
                loading="lazy"
                decoding="async"
                className="social-icon"
              />
            </a>
            <a href="#" className="social-link w-inline-block">
              <img
                width="30"
                height="30"
                alt=""
                src="/images/snaxx-brand-letter-x.svg"
                loading="lazy"
                decoding="async"
                className="social-icon"
              />
            </a>
            <a href="#" className="social-link w-inline-block">
              <img
                width="30"
                height="30"
                alt=""
                src="/images/snaxx-brand-letter-a.svg"
                loading="lazy"
                decoding="async"
                className="social-icon"
              />
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
