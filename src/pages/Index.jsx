import { Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import pageScripts from '../scripts/pages/index.js'

// Ported from reference/index.html — the LatPax "index / explore" page.
export default function Index() {
  return (
    <Layout pageScripts={pageScripts}>
      <div className="page-wrapper">
        <section className="section">
          <div className="w-layout-blockcontainer container index-hero w-container">
            <div className="w-layout-grid index-heading-grid one-column _100-width">
              <div id="w-node-_55ef2177-0b63-e944-8b51-123478afe057-ab1c403c" className="div-block">
                <h1 className="h1-heading index">
                  Open a pack.
                  <br />
                </h1>
                <h2 className="heading-2">Build something great.</h2>
                <div className="text-box index-sub auto-center">
                  <p className="paragraph">
                    <strong className="bold-text">
                      LatPax turns premium design &amp; dev resources into
                      collectible booster pax. Rip one open, grab the goods,
                      and ship your next project faster than ever.
                    </strong>
                  </p>
                </div>
              </div>
            </div>
            <div className="index-youtube-container">
              <div className="index-call-out">
                <div className="index-call-out-inner" />
              </div>
              <div className="video w-video w-embed u-video-aspect">
                <img
                  src="/thumbs/lineup.png"
                  alt="A first look at the LatPax lineup — six collectible pax of design and dev resources."
                  className="index-hero-media"
                />
              </div>
            </div>
          </div>
        </section>
        <section className="section main-index-body">
          <div className="container index w-container">
            <div className="text-box-2 main-index-display-heading">
              <h2 className="h2-heading-2 main-index-intro">
                Everything you get with LatPax:
              </h2>
              <div className="w-layout-grid display-stat-grid">
                <div id="w-node-_64bae72c-3ac7-6841-9675-44d7621241f5-ab1c403c" className="card-index display-text">
                  <div className="display-text-box">
                    <div className="display-text">
                      <span className="black-display-text-color-span">6</span>{' '}
                      PAX
                    </div>
                  </div>
                </div>
                <div id="w-node-_64bae72c-3ac7-6841-9675-44d7621241fb-ab1c403c" className="card-index display-text">
                  <div className="display-text-box">
                    <div className="display-text">
                      <span className="black-display-text-color-span">
                        500+
                      </span>{' '}
                      Assets
                    </div>
                  </div>
                </div>
                <div id="w-node-_64bae72c-3ac7-6841-9675-44d762124201-ab1c403c" className="card-index display-text">
                  <div className="display-text-box">
                    <div className="display-text">
                      Instant, one-click downloads
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-layout-grid main-index-templates-grid">
              <h2 id="w-node-_64bae72c-3ac7-6841-9675-44d762124206-ab1c403c" className="main-index-grid-title">Main Pages</h2>
              <Link to="/about" id="w-node-_64bae72c-3ac7-6841-9675-44d762124208-ab1c403c" className="main-index-link-block w-inline-block">
                <div className="template-image-wrapper red-border">
                  <img
                    loading="lazy"
                    src="/thumbs/about.png"
                    alt=""
                    className="content-image _100-width-height"
                  />
                </div>
                <div className="template-name-wrapper">
                  <div className="template-title">About</div>
                </div>
              </Link>
              <Link
                to="/benefits"
                id="w-node-_64bae72c-3ac7-6841-9675-44d76212420e-ab1c403c" className="main-index-link-block w-inline-block"
              >
                <div className="template-image-wrapper red-border">
                  <img
                    loading="lazy"
                    src="/thumbs/benefits.png"
                    alt=""
                    className="content-image _100-width-height"
                  />
                </div>
                <div className="template-name-wrapper">
                  <div className="template-title">Benefits</div>
                </div>
              </Link>
              <Link to="/shop" id="w-node-_64bae72c-3ac7-6841-9675-44d762124214-ab1c403c" className="main-index-link-block w-inline-block">
                <div className="template-image-wrapper red-border">
                  <img
                    loading="lazy"
                    src="/thumbs/shop.png"
                    alt=""
                    className="content-image _100-width-height"
                  />
                </div>
                <div className="template-name-wrapper">
                  <div className="template-title">Shop all</div>
                </div>
              </Link>
              <Link
                to="/home-01"
                id="w-node-_64bae72c-3ac7-6841-9675-44d762124220-ab1c403c" className="main-index-link-block w-inline-block"
              >
                <div className="template-image-wrapper red-border">
                  <img
                    loading="lazy"
                    src="/thumbs/lineup.png"
                    alt=""
                    className="content-image _100-width-height"
                  />
                </div>
                <div className="template-name-wrapper">
                  <div className="template-title">The Lineup</div>
                </div>
              </Link>
            </div>
            <div className="w-layout-grid main-index-templates-grid cms">
              <h2 id="w-node-_64bae72c-3ac7-6841-9675-44d762124227-ab1c403c" className="main-index-grid-title">Explore</h2>
              <Link
                to="/category"
                id="w-node-_64bae72c-3ac7-6841-9675-44d762124229-ab1c403c" className="main-index-link-block w-inline-block"
              >
                <div className="template-image-wrapper">
                  <img
                    src="/thumbs/category.png"
                    alt=""
                    loading="lazy"
                    className="content-image _100-width-height"
                  />
                </div>
                <div className="template-name-wrapper">
                  <div className="template-title">Categories</div>
                </div>
              </Link>
              <Link to="/blog" id="w-node-_64bae72c-3ac7-6841-9675-44d76212422f-ab1c403c" className="main-index-link-block w-inline-block">
                <div className="template-image-wrapper">
                  <img
                    loading="lazy"
                    src="/thumbs/blog.png"
                    alt=""
                    className="content-image _100-width-height"
                  />
                </div>
                <div className="template-name-wrapper">
                  <div className="template-title">Blog Article</div>
                </div>
              </Link>
              <Link
                to="/pack/adobe-pack"
                id="w-node-_64bae72c-3ac7-6841-9675-44d762124241-ab1c403c" className="main-index-link-block w-inline-block"
              >
                <div className="template-image-wrapper">
                  <img
                    src="/thumbs/product.png"
                    alt=""
                    loading="lazy"
                    className="content-image _100-width-height"
                  />
                </div>
                <div className="template-name-wrapper">
                  <div className="template-title">Pack Page</div>
                </div>
              </Link>
            </div>
            <div className="w-layout-grid main-index-templates-grid cms">
              <h2 id="w-node-_334c9362-2c23-21c7-5cb9-bd90167f1b97-ab1c403c" className="main-index-grid-title">Checkout</h2>
              <Link
                to="/paypal-checkout"
                id="w-node-_334c9362-2c23-21c7-5cb9-bd90167f1b99-ab1c403c" className="main-index-link-block w-inline-block"
              >
                <div className="template-image-wrapper">
                  <img
                    src="/thumbs/paypal.png"
                    alt=""
                    loading="lazy"
                    className="content-image _100-width-height"
                  />
                </div>
                <div className="template-name-wrapper">
                  <div className="template-title">Paypal Checkout</div>
                </div>
              </Link>
              <Link
                to="/checkout"
                id="w-node-_334c9362-2c23-21c7-5cb9-bd90167f1ba5-ab1c403c" className="main-index-link-block w-inline-block"
              >
                <div className="template-image-wrapper">
                  <img
                    src="/thumbs/checkout.png"
                    alt=""
                    loading="lazy"
                    className="content-image _100-width-height"
                  />
                </div>
                <div className="template-name-wrapper">
                  <div className="template-title">Checkout</div>
                </div>
              </Link>
            </div>
            <div className="w-layout-grid main-index-templates-grid cms">
              <h2 id="w-node-f885c26b-9451-3d10-9fe5-1114f4b6afc3-ab1c403c" className="main-index-grid-title">Other</h2>
              <Link to="/404" id="w-node-f885c26b-9451-3d10-9fe5-1114f4b6afc5-ab1c403c" className="main-index-link-block w-inline-block">
                <div className="template-image-wrapper">
                  <img
                    src="/thumbs/notfound.png"
                    alt=""
                    loading="lazy"
                    className="content-image _100-width-height"
                  />
                </div>
                <div className="template-name-wrapper">
                  <div className="template-title">404</div>
                </div>
              </Link>
              <Link
                to="/password"
                id="w-node-f885c26b-9451-3d10-9fe5-1114f4b6afcb-ab1c403c" className="main-index-link-block w-inline-block"
              >
                <div className="template-image-wrapper">
                  <img
                    src="/thumbs/password.png"
                    alt=""
                    loading="lazy"
                    className="content-image _100-width-height"
                  />
                </div>
                <div className="template-name-wrapper">
                  <div className="template-title">Password</div>
                </div>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  )
}
