import { Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import pageScripts from '../scripts/pages/shop-all.js'
import PAX from '../data/pax.js'

// Ported from reference/shop-all.html — the LatPax "shop all pax" page.
export default function ShopAll() {
  return (
    <Layout pageScripts={pageScripts}>
      <div className="page-wrapper page-shop-all">
        <section className="section shop-all-hero">
          <div className="w-layout-blockcontainer container shop-all-hero w-container">
            <div className="content-wrapper shop-all-hero">
              <div className="content-block shop-all-01">
                <div className="heading-text-box sub-hero center-tablet">
                  <h1
                    page-load=""
                    text-split=""
                    chars-pop=""
                    duration="0.5"
                    className="h1-heading shop-all"
                  >
                    New year, new pax
                  </h1>
                  <div
                    delay="0.2"
                    slide-up=""
                    duration="0.6"
                    page-load=""
                    className="text-box shop-all-hero-sub"
                  >
                    <p className="paragraph no-margin">
                      Explore the full LatPax lineup in one place. From bold
                      classics to unexpected favorites, every pack is built for
                      easy, one-click downloads and real, production-ready
                      quality—no overthinking required.
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-block shop-all-02">
                <div
                  duration="0.6"
                  slide-up=""
                  className="image-wrapper shop-all-hero"
                >
                  <img
                    alt="The LatPax lineup — collectible pax of premium design and dev resources."
                    src="/Adobe_Pack_1.png"
                    loading="lazy"
                    className="content-image _100"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="w-layout-blockcontainer container shop-all-collection w-container">
            <div className="w-layout-grid heading-grid flex-vertical-left-large-mobile">
              <div
                id="w-node-_428b9db9-34f5-1ed5-d1b4-c1fe4274847e-ab1c403b"
                className="grid-block"
              >
                <div className="text-box">
                  <h2
                    words-slide-up=""
                    text-split=""
                    className="h2-heading small shop-all"
                  >
                    Choose a Category
                  </h2>
                </div>
              </div>
            </div>
            <div
              duration="0.4"
              slide-up=""
              stagger="0.12"
              className="shop-all-tab-menu"
            >
              <a href="#" className="shop-all-tab-link current _03 w-inline-block">
                <div className="tab-link-inner">
                  <div className="tab-link-title">Best Sellers</div>
                </div>
              </a>
              <a href="#" className="shop-all-tab-link _02 w-inline-block">
                <div className="tab-link-inner">
                  <div className="tab-link-title">New Arrivals</div>
                </div>
              </a>
              <a href="#" className="shop-all-tab-link _03 w-inline-block">
                <div className="tab-link-inner">
                  <div className="tab-link-title">On Sale</div>
                </div>
              </a>
            </div>
            <div className="shop-all-tab-content _01">
              <div className="best-sellers-product-collection-list-wrapper w-dyn-list">
                <div role="list" className="product-collection-list w-dyn-items pack-grid">
                  {PAX.map((pack) => (
                    <div role="listitem" className="product-item w-dyn-item" key={pack.slug}>
                      <Link to={`/pack/${pack.slug}`} className="product-box-container w-inline-block">
                        <div className="product-box-top">
                          <h3 className="h3-heading product-title">{pack.name}</h3>
                        </div>
                        <div className="image-wrapper product-box">
                          <img
                            src={pack.image}
                            loading="lazy"
                            alt={`${pack.name} — ${pack.tag}`}
                            className="content-image _100"
                          />
                        </div>
                        <div className="product-box-bottom-container">
                          <div className="product-box-bottom-button-empty">
                            <div>Shop Now</div>
                          </div>
                          <div className="pricing-block-container">
                            <div className="price-text-block">{pack.price}</div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="shop-all-tab-content _02">
              <div className="new-arrivlas-product-collection-list-wrapper w-dyn-list">
                <div role="list" className="product-collection-list w-dyn-items pack-grid">
                  {PAX.slice(0, 3).map((pack) => (
                    <div role="listitem" className="product-item w-dyn-item" key={pack.slug}>
                      <Link to={`/pack/${pack.slug}`} className="product-box-container w-inline-block">
                        <div className="product-box-top">
                          <h3 className="h3-heading product-title">{pack.name}</h3>
                        </div>
                        <div className="image-wrapper product-box">
                          <img
                            src={pack.image}
                            loading="lazy"
                            alt={`${pack.name} — ${pack.tag}`}
                            className="content-image _100"
                          />
                        </div>
                        <div className="product-box-bottom-container">
                          <div className="product-box-bottom-button-empty">
                            <div>Shop Now</div>
                          </div>
                          <div className="pricing-block-container">
                            <div className="price-text-block">{pack.price}</div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="shop-all-tab-content _03">
              <div className="on-sale-product-collection-list-wrapper w-dyn-list">
                <div role="list" className="product-collection-list w-dyn-items pack-grid">
                  {PAX.slice(3, 6).map((pack) => (
                    <div role="listitem" className="product-item w-dyn-item" key={pack.slug}>
                      <Link to={`/pack/${pack.slug}`} className="product-box-container w-inline-block">
                        <div className="product-box-top">
                          <h3 className="h3-heading product-title">{pack.name}</h3>
                        </div>
                        <div className="image-wrapper product-box">
                          <img
                            src={pack.image}
                            loading="lazy"
                            alt={`${pack.name} — ${pack.tag}`}
                            className="content-image _100"
                          />
                        </div>
                        <div className="product-box-bottom-container">
                          <div className="product-box-bottom-button-empty">
                            <div>Shop Now</div>
                          </div>
                          <div className="pricing-block-container">
                            <div className="price-text-block">{pack.price}</div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <section className="section">
        <div className="w-layout-blockcontainer container cta-bottom w-container">
          <div
            duration="0.4"
            scale-up=""
            className="image-wrapper diamond-star-02"
          >
            <img
              src="/images/snaxx-red-diamond-accent.svg"
              loading="lazy"
              alt=""
              className="nav-logo-header"
            />
          </div>
          <div
            duration="0.4"
            scale-up=""
            className="image-wrapper diamond-star-01"
          >
            <img
              src="/images/snaxx-yellow-diamond-accent.svg"
              loading="lazy"
              alt=""
              className="nav-logo-header"
            />
          </div>
          <div className="cta-content-large">
            <div className="column-small column-center">
              <h2
                words-slide-up=""
                text-split=""
                className="h2-heading two-column"
              >
                GET 15% OFF YOUR FIRST ORDER.
              </h2>
              <div
                duration="0.6"
                slide-blur-fade-down=""
                className="text-box"
              >
                <p className="paragraph no-margin">
                  Be the first to know and receive in-depth articles about LatPax
                </p>
              </div>
            </div>
            <div className="form-block w-form">
              <form
                id="email-form"
                name="email-form"
                data-name="Email Form"
                method="get"
                className="cta-column"
                data-wf-page-id="6a4b859f6f0062f5ab1c403b"
                data-wf-element-id="1a208f3d-8f82-d11d-cb51-168a9677339e"
              >
                <div
                  stagger="0.12"
                  slide-up=""
                  duration="0.4"
                  className="form-row"
                >
                  <input
                    className="form-text-field-rounded w-input"
                    maxLength="256"
                    name="Newsletter-Email"
                    data-name="Newsletter Email"
                    placeholder="Enter Your Email..."
                    type="email"
                    id="Newsletter-Email"
                  />
                  <input
                    type="submit"
                    data-wait="Please wait..."
                    className="submitt-form-button w-button"
                    value="Subscribe"
                  />
                </div>
              </form>
              <div className="message-success w-form-done">
                <div>Thank you! Your submission has been received!</div>
              </div>
              <div className="w-form-fail">
                <div>Oops! Something went wrong while submitting the form.</div>
              </div>
            </div>
          </div>
        </div>
        <div className="background">
          <div className="noise" />
        </div>
      </section>
    </Layout>
  )
}
