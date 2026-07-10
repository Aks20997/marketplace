import { Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import BlobButton from '../components/BlobButton.jsx'
import LottieWave from '../components/LottieWave.jsx'
import pageScripts from '../scripts/pages/home-01.js'
import { PAX } from '../data/pax.js'

// Ported from reference/home-01.html — the LatPax "home / lineup" landing page.
// The `page-home` class on .page-wrapper scopes the pack-render fitting rules
// in src/styles/overrides.css to this page.

// One tile of the "Feed your feed" marquee, tinted with the pack's accent.
function InstaPost({ pack }) {
  return (
    <div
      className={`social-image-wrap instapost pack-accent pack-accent--${pack.color}`}
    >
      <img
        className="content-image _100-full absolute-cover"
        src={pack.image}
        width="250"
        height="250"
        alt={`${pack.name} — ${pack.tag}`}
        decoding="async"
        loading="lazy"
      />
    </div>
  )
}

export default function Home01() {
  return (
    <Layout pageScripts={pageScripts}>
      <div className="page-wrapper page-home">
        <section className="section red-text">
          <div className="hero-background-image-wrapper" />
          <div className="w-layout-blockcontainer container home-hero w-container">
            <div className="image-wrapper chip-04">
              <img
                loading="lazy"
                src="/Latpax Orange.png"
                alt="LatPax Orange Pack"
                className="content-image _100"
              />
            </div>
            <div className="image-wrapper chip-03">
              <img
                loading="lazy"
                src="/Latpax Yellow.png"
                alt="LatPax Yellow Pack"
                className="content-image _100"
              />
            </div>
            <div className="image-wrapper chip-02">
              <img
                loading="lazy"
                src="/Latpax Pink.png"
                alt="LatPax Pink Pack"
                className="content-image _100"
              />
            </div>
            <div className="image-wrapper chip-01">
              <img
                loading="lazy"
                src="/Latpax Purple.png"
                alt="LatPax Purple Pack"
                className="content-image _100"
              />
            </div>
            <div className="content-wrapper home-hero">
              <div className="review-stars-holder">
                <div
                  href="#"
                  duration="0.8"
                  fade-up=""
                  page-load=""
                  className="review-5-stars"
                >
                  <div className="review-stars-inner">
                    <img
                      loading="lazy"
                      src="/images/snaxx-five-star-rating.svg"
                      alt="Five star rating graphic representing customer reviews for LatPax pax."
                      className="_5-stars-image product-image"
                    />
                    <p className="text-block no-margin">334 Reviews</p>
                  </div>
                </div>
              </div>
              <h1 className="h1-heading home-hero">ITS ALL ABOUT THE</h1>
              <h1 className="h1-heading home-hero _02">PAX</h1>
              <div className="button-container-03">
                <BlobButton to="/shop" arrow color="">
                  Shop all
                </BlobButton>
              </div>
            </div>
          </div>
          <LottieWave
            className="wave-lottie-animation below"
            data-animation-type="lottie"
          />
        </section>
        <section className="section red overflow-hidden">
          <div className="w-layout-blockcontainer container home-intro w-container">
            <div className="content-wrapper home-intro">
              <div className="w-layout-grid heading-grid center-two-rows tablet-flex-center">
                <div
                  sa="1"
                  id="w-node-_9993b91e-2411-bed2-1288-66327f92d954-ab1c4026"
                  className="grid-block"
                >
                  <div className="text-box">
                    <h2
                      words-slide-up=""
                      text-split=""
                      className="h2-heading no-margin large"
                    >
                      Build Better. Ship Smarter.
                    </h2>
                  </div>
                </div>
                <div
                  sa="1"
                  id="w-node-_1a583d84-af39-fd8a-9ded-97bb8489c36c-ab1c4026"
                  className="grid-block"
                >
                  <div
                    duration="0.6"
                    slide-blur-fade-down=""
                    className="text-box"
                  >
                    <p className="paragraph no-margin">
                                            LatPax pax are built for bold results and real momentum—made
                      without bloat, filler, or busywork. With production-ready assets
                      in every pack and zero setup, they’re designed for shipping work
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              delay="0.2"
              scale-up-small=""
              duration="0.6"
              className="image-wrapper gif-intro"
            >
              <img
                src="/All Packs Showcase.png"
                loading="lazy"
                alt="The six LatPax pax lined up side by side."
                className="intro-gif-image _01"
              />
              <img
                src="/All Packs Showcase.png"
                loading="lazy"
                alt="The six LatPax pax lined up side by side."
                className="intro-gif-image _02"
              />
            </div>
          </div>
          <div className="content-wrapper hand-with-bag">
            <div className="content-block hand-with-bag _01">
              <img
                src="/Latpax Grey.png"
                loading="lazy"
                alt="LatPax Grey Edition Pack"
                className="content-image _100-width"
              />
            </div>
            <div className="content-block hand-with-bag _02">
              <img
                src="/Latpax Green.png"
                loading="lazy"
                alt="LatPax Green Edition Pack"
                className="content-image hand-with-bag"
              />
            </div>
          </div>
        </section>
        <section className="section">
          <LottieWave
            className="wave-lottie-animation below flipped"
            data-animation-type="lottie"
          />
          <div className="w-layout-blockcontainer container product-wheel-holder w-container">
            <div
              sa-delay="0.2"
              sa-group=""
              sa-t="scroll"
              sa-s="0.22"
              sa-start="top 60%"
              className="content-wrapper wheel-product"
            >
              <div
                delay="0.2"
                scale-up=""
                duration="0.5"
                className="top-eyebrow flavors"
              >
                <div className="insta-handle-text">6 PAX!</div>
              </div>
              <div
                duration="0.6"
                slide-blur-fade-down=""
                className="heading-image-wrapper lineup"
              >
                <img
                  src="/images/snaxx-the-lineup-text-graphic.svg"
                  loading="lazy"
                  alt="Text graphic reading “The Lineup” introducing the LatPax pax."
                  className="content-image _100-full"
                />
              </div>
              <div className="button-container-03">
                <BlobButton to="/shop" arrow color="">
                  Shop all
                </BlobButton>
              </div>
            </div>
            <div className="product-slider">
              <div className="product-prev">
                <img
                  loading="lazy"
                  src="/images/snaxx-arrow-left.svg"
                  alt=""
                  className="slide-arrow"
                />
              </div>
              <div className="product-next">
                <img
                  loading="lazy"
                  src="/images/arrow-right.svg"
                  alt=""
                  className="slide-arrow"
                />
              </div>
              <div className="product-wheel-viewport">
                <div className="product-wheel">
                  <div className="product-slide">
                    <div className="product-slide-inner _01">
                      <div className="product-content-hold">
                        <div className="product-image-wrapper-main product-image">
                          <img
                            loading="lazy"
                            src="/Adobe_Pack_1.png"
                            alt="LatPax Adobe Pack — layered PSD & AI templates in bold red packaging."
                            className="content-image _100-full product-image"
                          />
                        </div>
                      </div>
                      <div className="product-bottom-info-box">
                        <h3 className="h3-heading-main product-name">Adobe Pack</h3>
                        <Link
                          to="/pack/adobe-pack"
                          className="product-slide-button-container cheddar w-inline-block"
                        >
                          <div className="product-slide-button-wrapper _01">
                            <div>Preorder</div>
                            <div className="button-plus w-embed">
                              <svg
                                id="Layer_2"
                                viewBox="0 0 99.43 99.43"
                                xmlns="http://www.w3.org/2000/svg"
                                data-name="Layer 2"
                              >
                                <g
                                  id="Layer_1-2"
                                  width="inherit"
                                  height="inherit"
                                  fill="currentColor"
                                  data-name="Layer 1"
                                >
                                  <path d="m89.49 39.77h-29.83v-29.83c0-5.49-4.45-9.94-9.94-9.94-5.49 0-9.94 4.45-9.94 9.94v29.83h-29.84c-5.49 0-9.94 4.45-9.94 9.94s4.45 9.94 9.94 9.94h29.83v29.83c0 5.49 4.45 9.94 9.94 9.94 5.49 0 9.94-4.45 9.94-9.94v-29.83h29.83c5.49 0 9.94-4.45 9.94-9.94s-4.45-9.94-9.94-9.94z" />
                                </g>
                              </svg>
                            </div>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="product-slide">
                    <div className="product-slide-inner _02">
                      <div className="product-content-hold">
                        <div className="product-image-wrapper-main product-image">
                          <img
                            src="/Dev_Pack_1.png"
                            alt="LatPax Dev Pack — production-ready website source code in yellow packaging."
                            loading="lazy"
                            className="content-image _100-full product-image"
                          />
                        </div>
                      </div>
                      <div className="product-bottom-info-box">
                        <h3 className="h3-heading-main product-name">Dev Pack</h3>
                        <Link
                          to="/pack/dev-pack"
                          className="product-slide-button-container sour-pickle w-inline-block"
                        >
                          <div className="product-slide-button-wrapper _02">
                            <div>Preorder</div>
                            <div className="button-plus w-embed">
                              <svg
                                id="Layer_2"
                                viewBox="0 0 99.43 99.43"
                                xmlns="http://www.w3.org/2000/svg"
                                data-name="Layer 2"
                              >
                                <g
                                  id="Layer_1-2"
                                  width="inherit"
                                  height="inherit"
                                  fill="currentColor"
                                  data-name="Layer 1"
                                >
                                  <path d="m89.49 39.77h-29.83v-29.83c0-5.49-4.45-9.94-9.94-9.94-5.49 0-9.94 4.45-9.94 9.94v29.83h-29.84c-5.49 0-9.94 4.45-9.94 9.94s4.45 9.94 9.94 9.94h29.83v29.83c0 5.49 4.45 9.94 9.94 9.94 5.49 0 9.94-4.45 9.94-9.94v-29.83h29.83c5.49 0 9.94-4.45 9.94-9.94s-4.45-9.94-9.94-9.94z" />
                                </g>
                              </svg>
                            </div>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="product-slide">
                    <div className="product-slide-inner _03">
                      <div className="product-content-hold">
                        <div className="product-image-wrapper-main product-image">
                          <img
                            loading="lazy"
                            src="/Social_Pack_1.png"
                            alt="LatPax Social Pack — thumb-stopping social templates in blue packaging."
                            className="content-image _100-full product-image"
                          />
                        </div>
                      </div>
                      <div className="product-bottom-info-box">
                        <h3 className="h3-heading-main product-name">Social Pack</h3>
                        <Link
                          to="/pack/social-pack"
                          className="product-slide-button-container chili w-inline-block"
                        >
                          <div className="product-slide-button-wrapper _03">
                            <div>Preorder</div>
                            <div className="button-plus w-embed">
                              <svg
                                id="Layer_2"
                                viewBox="0 0 99.43 99.43"
                                xmlns="http://www.w3.org/2000/svg"
                                data-name="Layer 2"
                              >
                                <g
                                  id="Layer_1-2"
                                  width="inherit"
                                  height="inherit"
                                  fill="currentColor"
                                  data-name="Layer 1"
                                >
                                  <path d="m89.49 39.77h-29.83v-29.83c0-5.49-4.45-9.94-9.94-9.94-5.49 0-9.94 4.45-9.94 9.94v29.83h-29.84c-5.49 0-9.94 4.45-9.94 9.94s4.45 9.94 9.94 9.94h29.83v29.83c0 5.49 4.45 9.94 9.94 9.94 5.49 0 9.94-4.45 9.94-9.94v-29.83h29.83c5.49 0 9.94-4.45 9.94-9.94s-4.45-9.94-9.94-9.94z" />
                                </g>
                              </svg>
                            </div>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="product-slide">
                    <div className="product-slide-inner _04">
                      <div className="product-content-hold">
                        <div className="product-image-wrapper-main product-image">
                          <img
                            src="/UI_UX_Pack_1.png"
                            alt="LatPax UI/UX Pack — Figma UI kits in purple packaging."
                            loading="lazy"
                            className="content-image _100-full product-image"
                          />
                        </div>
                      </div>
                      <div className="product-bottom-info-box">
                        <h3 className="h3-heading-main product-name">UI/UX Pack</h3>
                        <Link
                          to="/pack/ui-ux-pack"
                          className="product-slide-button-container ocean-salty w-inline-block"
                        >
                          <div className="product-slide-button-wrapper _04">
                            <div>Preorder</div>
                            <div className="button-plus w-embed">
                              <svg
                                id="Layer_2"
                                viewBox="0 0 99.43 99.43"
                                xmlns="http://www.w3.org/2000/svg"
                                data-name="Layer 2"
                              >
                                <g
                                  id="Layer_1-2"
                                  width="inherit"
                                  height="inherit"
                                  fill="currentColor"
                                  data-name="Layer 1"
                                >
                                  <path d="m89.49 39.77h-29.83v-29.83c0-5.49-4.45-9.94-9.94-9.94-5.49 0-9.94 4.45-9.94 9.94v29.83h-29.84c-5.49 0-9.94 4.45-9.94 9.94s4.45 9.94 9.94 9.94h29.83v29.83c0 5.49 4.45 9.94 9.94 9.94 5.49 0 9.94-4.45 9.94-9.94v-29.83h29.83c5.49 0 9.94-4.45 9.94-9.94s-4.45-9.94-9.94-9.94z" />
                                </g>
                              </svg>
                            </div>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="product-slide">
                    <div className="product-slide-inner _05">
                      <div className="product-content-hold">
                        <div className="product-image-wrapper-main product-image">
                          <img
                            src="/Video_Pack_1.png"
                            alt="LatPax Video Pack — motion and video assets in orange packaging."
                            loading="lazy"
                            className="content-image _100-full product-image"
                          />
                        </div>
                      </div>
                      <div className="product-bottom-info-box">
                        <h3 className="h3-heading-main product-name">Video Pack</h3>
                        <Link
                          to="/pack/video-pack"
                          className="product-slide-button-container charred-onion w-inline-block"
                        >
                          <div className="product-slide-button-wrapper _05">
                            <div>Preorder</div>
                            <div className="button-plus w-embed">
                              <svg
                                id="Layer_2"
                                viewBox="0 0 99.43 99.43"
                                xmlns="http://www.w3.org/2000/svg"
                                data-name="Layer 2"
                              >
                                <g
                                  id="Layer_1-2"
                                  width="inherit"
                                  height="inherit"
                                  fill="currentColor"
                                  data-name="Layer 1"
                                >
                                  <path d="m89.49 39.77h-29.83v-29.83c0-5.49-4.45-9.94-9.94-9.94-5.49 0-9.94 4.45-9.94 9.94v29.83h-29.84c-5.49 0-9.94 4.45-9.94 9.94s4.45 9.94 9.94 9.94h29.83v29.83c0 5.49 4.45 9.94 9.94 9.94 5.49 0 9.94-4.45 9.94-9.94v-29.83h29.83c5.49 0 9.94-4.45 9.94-9.94s-4.45-9.94-9.94-9.94z" />
                                </g>
                              </svg>
                            </div>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="product-slide">
                    <div className="product-slide-inner _06">
                      <div className="product-content-hold">
                        <div className="product-image-wrapper-main product-image">
                          <img
                            src="/Latpax_Green_1.png"
                            alt="LatPax Consultant Pack — strategy playbooks in green packaging."
                            loading="lazy"
                            className="content-image _100-full product-image"
                          />
                        </div>
                      </div>
                      <div className="product-bottom-info-box">
                        <h3 className="h3-heading-main product-name">Consultant Pack</h3>
                        <Link
                          to="/pack/consultant-pack"
                          className="product-slide-button-container fresh-chive w-inline-block"
                        >
                          <div className="product-slide-button-wrapper _06">
                            <div>Preorder</div>
                            <div className="button-plus w-embed">
                              <svg
                                id="Layer_2"
                                viewBox="0 0 99.43 99.43"
                                xmlns="http://www.w3.org/2000/svg"
                                data-name="Layer 2"
                              >
                                <g
                                  id="Layer_1-2"
                                  width="inherit"
                                  height="inherit"
                                  fill="currentColor"
                                  data-name="Layer 1"
                                >
                                  <path d="m89.49 39.77h-29.83v-29.83c0-5.49-4.45-9.94-9.94-9.94-5.49 0-9.94 4.45-9.94 9.94v29.83h-29.84c-5.49 0-9.94 4.45-9.94 9.94s4.45 9.94 9.94 9.94h29.83v29.83c0 5.49 4.45 9.94 9.94 9.94 5.49 0 9.94-4.45 9.94-9.94v-29.83h29.83c5.49 0 9.94-4.45 9.94-9.94s-4.45-9.94-9.94-9.94z" />
                                </g>
                              </svg>
                            </div>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="w-layout-blockcontainer container variety-pack w-container">
            <div className="variety-pack-content-wrapper">
              <div className="w-layout-grid content-grid variety">
                <div
                  id="w-node-_920cfde8-2966-cbda-ee60-6ab650591c4d-ab1c4026"
                  className="grid-block"
                >
                  <div
                    sa-delay="0.1"
                    sa-group=""
                    sa-t="scroll"
                    sa-s="0.1"
                    sa-start="top 60%"
                    className="content-wrapper variety-pack"
                  >
                    <div className="text-box variety-pack-left-block">
                      <h2
                        words-slide-up=""
                        text-split=""
                        className="h2-heading two-column"
                      >
                        Get the LatPax variety pack delivered today
                      </h2>
                      <div className="variety-pack-icons-container">
                        <div className="variety-pack-icons-wrapper">
                          <img
                            className="variety-pack-icon"
                            delay="0.2"
                            src="/images/snaxx-connection-icon.svg"
                            alt=""
                            duration="0.5"
                            loading="lazy"
                            scale-up=""
                          />
                          <div className="w-layout-vflex flex-block-wrapper">
                            <div
                              lines-drop=""
                              text-split=""
                              className="variety-pack-icon-title"
                            >
                              LOADED WITH ASSETS
                            </div>
                            <p
                              duration="0.3"
                              text-split=""
                              lines-drop=""
                              delay="0.4"
                              className="small-paragraph no-margin"
                            >
                              Loaded with ready-to-use assets to speed up every build
                            </p>
                          </div>
                        </div>
                        <div className="variety-pack-icons-wrapper">
                          <img
                            className="variety-pack-icon"
                            delay="0.2"
                            src="/images/snaxx-pyramid-icon.svg"
                            alt=""
                            duration="0.5"
                            loading="lazy"
                            scale-up=""
                          />
                          <div className="w-layout-vflex flex-block-wrapper">
                            <div
                              lines-drop=""
                              text-split=""
                              className="variety-pack-icon-title"
                            >
                              PRODUCTION-READY
                            </div>
                            <p
                              duration="0.3"
                              text-split=""
                              lines-drop=""
                              delay="0.4"
                              className="small-paragraph no-margin"
                            >
                              Production-ready files for smarter shipping
                            </p>
                          </div>
                        </div>
                        <div className="variety-pack-icons-wrapper">
                          <img
                            className="variety-pack-icon"
                            delay="0.2"
                            src="/images/snaxx-digestive-icon.svg"
                            alt=""
                            duration="0.5"
                            loading="lazy"
                            scale-up=""
                          />
                          <div className="w-layout-vflex flex-block-wrapper">
                            <div
                              lines-drop=""
                              text-split=""
                              className="variety-pack-icon-title"
                            >
                              FULLY-EDITABLE
                            </div>
                            <p
                              duration="0.3"
                              text-split=""
                              lines-drop=""
                              delay="0.4"
                              className="small-paragraph no-margin"
                            >
                              Fully-editable source files made to save you days
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="button-container-03">
                        <BlobButton to="/shop" arrow color="">
                          Shop all
                        </BlobButton>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid-block">
                  <div
                    delay="0.3"
                    slide-up-scale=""
                    duration="0.6"
                    className="image-wrapper variety-box-chips"
                  >
                    <img
                      className="content-image _100-full"
                      src="/All Packs Showcase.png"
                      height="Auto"
                      alt="LatPax pack lineup featuring multiple pax displayed together."
                      decoding="async"
                      loading="lazy"
                    />
                  </div>
                  <div className="image-wrapper variety-box">
                    <img
                      className="content-image _100-full variety-box"
                      src="/Paxbox Pattern.png"
                      height="Auto"
                      alt="LatPax branded Paxbox shipping boxes."
                      decoding="async"
                      duration="0.6"
                      slide-up=""
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="w-layout-blockcontainer container home-about w-container">
            <div className="w-layout-grid heading-grid center about-us-home">
              <div
                id="w-node-_396545fd-99b0-b237-6dc9-a7d399dcc5f8-ab1c4026"
                className="grid-block"
              >
                <div className="text-box about-home-heading">
                  <h2
                    words-slide-up=""
                    text-split=""
                    className="h2-heading no-margin large"
                  >
                    Built Around Better Choices
                  </h2>
                </div>
              </div>
            </div>
            <div className="content-wrapper about-us-home">
              <div className="content-block about-01 display-none-table">
                <div
                  duration="0.8"
                  slide-in-left=""
                  className="image-wrapper lifestyle-01"
                >
                  <img
                    src="/images/snaxx-snacking-with-drink.avif"
                    loading="lazy"
                    sizes="(max-width: 767px) 100vw, (max-width: 991px) 727.9921875px, 882px"
                    srcSet="/images/about_1_600x0_e1c.webp-p-500.avif 500w, /images/snaxx-snacking-with-drink.avif 882w"
                    alt="Maker working alongside LatPax pack assets."
                    className="content-image _100-full"
                  />
                </div>
              </div>
              <div className="content-block about-02">
                <div
                  duration="0.9"
                  slide-up=""
                  className="image-wrapper woman-eating-chips"
                >
                  <img
                    src="/images/snaxx-woman-eating-chip-portrait.avif"
                    loading="lazy"
                    alt="Studio portrait of a designer using LatPax resources."
                    className="content-image _100-full"
                  />
                </div>
                <div className="text-box about-us-home-middle">
                  <div className="about-home-sub-heading-text-box">
                    <h2
                      words-slide-up=""
                      text-split=""
                      className="h2-heading two-column smaller"
                    >
                      A DIFFERENT KIND OF STORE
                    </h2>
                  </div>
                  <div
                    duration="0.6"
                    slide-blur-fade-down=""
                    className="text-box"
                  >
                    <p className="paragraph">
                      LatPax started with a simple idea: great design &amp; dev
                      resources shouldn’t feel like a compromise. We set out to rethink
                      what a resource store could be by focusing on quality,
                      transparency, and consistency. No trends to chase, no
                      overpromising — just pax designed to fit naturally into modern
                      workflows. Lorem ipsum dolor sit amet, consectetur adipiscing
                      elit. Suspendisse varius enim in eros elementum tristique. Duis
                      cursus, mi quis viverra orna<br />
                      <br />
                      Everything we make is guided by clarity and intention, from the
                      assets we choose to the way our pax come together. LatPax is
                      about creating resources that feel straightforward, reliable, and
                      enjoyable — the kind you keep coming back to because they simply
                      work.
                    </p>
                    <div
                      duration="0.6"
                      slide-blur-fade-down=""
                      className="button-container-03"
                      style={{ marginTop: '30px' }}
                    >
                      <BlobButton to="/about" arrow color="">
                        About Us
                      </BlobButton>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-block about-03 display-none-tablet">
                <div
                  duration="0.8"
                  slide-in-right=""
                  className="image-wrapper lifestyle-02"
                >
                  <img
                    src="/images/snaxx-preparing-bowl-of-chips.avif"
                    loading="lazy"
                    sizes="(max-width: 767px) 100vw, (max-width: 991px) 727.9921875px, 882px"
                    srcSet="/images/about_2_600x0_e1c.webp-p-500.avif 500w, /images/snaxx-preparing-bowl-of-chips.avif 882w"
                    alt="Hands assembling a LatPax project from pack assets."
                    className="content-image _100-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="w-layout-blockcontainer container review w-container">
            <div className="w-layout-grid heading-grid home-reviews">
              <div
                id="w-node-edbe21fe-463b-f02d-78eb-636af6f596a0-ab1c4026"
                className="grid-block"
              >
                <div className="heading-text-box">
                  <h2
                    words-slide-up=""
                    text-split=""
                    className="h2-heading no-margin large"
                  >
                    Why Choose LatPax
                  </h2>
                </div>
              </div>
              <div
                id="w-node-edbe21fe-463b-f02d-78eb-636af6f596a4-ab1c4026"
                className="grid-block auto-right-tablet"
              >
                <div
                  duration="0.6"
                  slide-blur-fade-down=""
                  className="button-container-03"
                >
                  {/* The template pointed this at reviews.html; LatPax has no
                      reviews page, so it lands on the pack lineup instead. */}
                  <BlobButton to="/shop" arrow color="">
                    View all
                  </BlobButton>
                </div>
              </div>
            </div>
            <div className="product-slider-02">
              <div className="product-slider-wrapper-02">
                <div
                  child-selector=".product-slide-02"
                  slide-up=""
                  duration="0.6"
                  stagger="0.12"
                  className="product-slider-mask"
                >
                  <div className="product-slide-02 small-padding">
                    <div className="review-box-container">
                      <div className="image-wrapper review-image pack-accent pack-accent--blue">
                        <img
                          src="/LatPax blue.png"
                          loading="lazy"
                          alt="Designer reviewing work built with LatPax pax."
                          className="content-image _100-full absolute-cover-main"
                        />
                      </div>
                      <div className="review-box-inner">
                        <div className="review-quote">
                          “These pax replaced hours of grunt work completely. I’m
                          officially hooked.”
                        </div>
                      </div>
                      <div className="review-box-bottom">
                        <div className="review-handle">@jillb321</div>
                      </div>
                    </div>
                  </div>
                  <div className="product-slide-02 small-padding">
                    <div className="review-box-container">
                      <div className="image-wrapper review-image pack-accent pack-accent--yellow">
                        <img
                          src="/Latpax Gold Edition.png"
                          loading="lazy"
                          alt="Screens full of assets shipped from LatPax pax."
                          className="content-image _100-full absolute-cover-main"
                        />
                      </div>
                      <div className="review-box-inner">
                        <div className="review-quote">
                          “Every pack hits. The quality, the polish, everything is on
                          point.”
                        </div>
                      </div>
                      <div className="review-box-bottom">
                        <div className="review-handle">@tara543</div>
                      </div>
                    </div>
                  </div>
                  <div className="product-slide-02 small-padding">
                    <div className="review-box-container">
                      <div className="image-wrapper review-image pack-accent pack-accent--green">
                        <img
                          src="/Latpax Green.png"
                          loading="lazy"
                          alt="Founder browsing the LatPax pack lineup."
                          className="content-image _100-full absolute-cover-main"
                        />
                      </div>
                      <div className="review-box-inner">
                        <div className="review-quote">
                          “Finally a resource pack that actually looks good{' '}
                          <em>and</em> doesn’t need hours of cleanup after.”
                        </div>
                      </div>
                      <div className="review-box-bottom">
                        <div className="review-handle">@summer356</div>
                      </div>
                    </div>
                  </div>
                  <div className="product-slide-02 small-padding">
                    <div className="review-box-container">
                      <div className="image-wrapper review-image pack-accent pack-accent--red">
                        <img
                          src="/Latpax Grey.png"
                          loading="lazy"
                          alt="Developer wiring up a project from a LatPax pack."
                          className="content-image _100-full absolute-cover-main"
                        />
                      </div>
                      <div className="review-box-inner">
                        <div className="review-quote">
                          “Didn’t expect to build the whole landing page in one
                          sitting… but here we are. Seriously productive.”
                        </div>
                      </div>
                      <div className="review-box-bottom">
                        <div className="review-handle">@tanlitmas</div>
                      </div>
                    </div>
                  </div>
                  <div className="product-slide-02 small-padding">
                    <div className="review-box-container">
                      <div className="image-wrapper review-image pack-accent pack-accent--purple">
                        <img
                          src="/Latpax Pink.png"
                          loading="lazy"
                          alt="Team sharing assets pulled from LatPax pax."
                          className="content-image _100-full absolute-cover-main"
                        />
                      </div>
                      <div className="review-box-inner">
                        <div className="review-quote">
                          “Perfect balance of polish without the bloat. I keep coming
                          back for more.”
                        </div>
                      </div>
                      <div className="review-box-bottom">
                        <div className="review-handle">@kfe555</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                duration="0.3"
                slide-up=""
                className="slider-progress-container"
              >
                <div className="slider-progress-switch" />
              </div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="w-layout-blockcontainer container instagram w-container">
            <div className="w-layout-grid heading-grid home-reviews">
              <div
                id="w-node-_1cd62530-a228-64a6-65c2-446b2a1b5bd9-2a1b5bd6"
                className="grid-block"
              >
                <div className="heading-text-box social">
                  <h2
                    words-slide-up=""
                    text-split=""
                    className="h2-heading no-margin large"
                  >
                    Feed your feed
                  </h2>
                  <div
                    delay="0.2"
                    scale-up=""
                    duration="0.5"
                    className="insta-handle"
                  >
                    <div className="insta-handle-text">@latpax</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="marquee-main-content-container">
              <div className="marquee-horizontal-wrap alternate">
                <div className="marquee-horizontal-panel-alternate-01">
                  {PAX.map((pack) => (
                    <InstaPost pack={pack} key={pack.slug} />
                  ))}
                </div>
                <div className="marquee-horizontal-panel-alternate-01">
                  {PAX.map((pack) => (
                    <InstaPost pack={pack} key={`${pack.slug}-alt`} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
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
                  data-wf-page-id="6a4b859f6f0062f5ab1c4026"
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
      </div>
    </Layout>
  )
}
