import { Link } from 'react-router-dom'
import LottieWave from './LottieWave.jsx'

// Faithful port of the Webflow footer (the "darker-red" wave section) plus the
// floating blob CTA that follows it. Links and labels rebranded to LatPax.
export default function Footer() {
  return (
    <>
      <section className="section darker-red">
        <LottieWave
          className="wave-lottie-animation below footer"
          data-animation-type="lottie"
        />
        <div className="w-layout-blockcontainer container footer-main w-container">
          <div className="footer-blocks-container">
            <div id="w-node-_252e53e0-ec1a-0793-5c1f-c00389c98a62-89c98a5e" className="footer-block left">
              <div className="footer-large-column">
                <div className="footer-menu-title">MENU</div>
                <div className="wrap-v-regular">
                  <Link to="/" className="footer-link-dark">
                    Home
                  </Link>
                  <Link to="/home-01" className="footer-link-dark">
                    Lineup
                  </Link>
                  <Link to="/about" className="footer-link-dark">
                    About
                  </Link>
                  <Link to="/shop" className="footer-link-dark">
                    Shop all
                  </Link>
                  <Link to="/contact" className="footer-link-dark">
                    Contact
                  </Link>
                </div>
              </div>
            </div>
            <div id="w-node-e1e63dd5-bd7a-6ab4-f00b-e10e8c26aaed-89c98a5e" className="footer-block left">
              <div className="footer-large-column">
                <div className="footer-menu-title">EXPLORE</div>
                <div className="wrap-v-regular">
                  <Link to="/pack/adobe-pack" className="footer-link-dark">
                    Pack Page
                  </Link>
                </div>
              </div>
            </div>
            <div id="w-node-_252e53e0-ec1a-0793-5c1f-c00389c98a6f-89c98a5e" className="footer-block middle">
              <div className="footer-logo-image-wrapper">
                <Link to="/" className="footer-logo-link-block w-inline-block">
                  <span className="footer-wordmark-text">LatPax</span>
                </Link>
              </div>
            </div>
            <div id="w-node-_252e53e0-ec1a-0793-5c1f-c00389c98a79-89c98a5e" className="footer-block right">
              <div className="footer-large-column">
                <div className="footer-menu-title">SUPPORT</div>
                <div className="wrap-v-regular">
                  <Link to="/contact" className="footer-link-dark">
                    Contact us
                  </Link>
                  <Link to="/404" className="footer-link-dark">
                    404
                  </Link>
                  <Link to="/password" className="footer-link-dark">
                    Password
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="below-wave-footer-container">
          <div className="footer-bottom">
            <a href="#" id="w-node-_252e53e0-ec1a-0793-5c1f-c00389c98a86-89c98a5e" className="footer-bottom-link">
              © 2026 LatPax
            </a>
            <a href="#" className="footer-bottom-link">
              Six pax. Infinite builds.
            </a>
            <a href="#" className="footer-bottom-link">
              Made for makers
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
