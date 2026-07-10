import Layout from '../components/Layout.jsx'
import pageScripts from '../scripts/pages/about.js'

// Ported from reference/about.html — the LatPax "about / our story" page.
export default function About() {
  return (
    <Layout pageScripts={pageScripts}>
      <div className="page-wrapper">
        <section className="section red overflow-hidden">
          <div className="w-layout-blockcontainer container about-hero w-container">
            <div className="content-wrapper about-hero">
              <div className="content-block about-01">
                <h1 page-load="" text-split="" chars-pop="" duration="0.5" className="h1-heading about-hero">Build</h1>
              </div>
              <div className="content-block about-04">
                <div page-load="" scale-up-out="" duration="0.5" delay="0.2" className="image-wrapper about-hero-bag">
                  <img
                    src="/Adobe_Pack_1.png"
                    loading="lazy"
                    alt="The LatPax Adobe Pack — layered PSD &amp; AI templates."
                    className="content-image _100-full"
                  />
                </div>
              </div>
              <div className="content-block about-03">
                <div className="text-box about-hero-sub">
                  <div page-load="" text-split="" words-slide-up="" duration="0.4" delay="0.4" className="about-hero-sub">PAX FOR MAKERS</div>
                </div>
                <h1 page-load="" text-split="" chars-pop="" duration="0.5" delay="0.1" id="w-node-_79e3d4de-12e4-688b-eb16-9d953ac8b6d8-ab1c4037" className="h1-heading about-hero">Loud</h1>
                <div page-load="" slide-up="" duration="0.4" delay="0.5" className="image-wrapper line-graphic">
                  <img src="/images/snaxx-white-squiggle-accent.svg" loading="lazy" alt="" className="content-image _100-full" />
                </div>
              </div>
            </div>
          </div>
          <div className="image-wrapper curved-divider">
            <img src="/images/snaxx-red-curve-accent.svg" loading="lazy" alt="" className="content-image _100-full block" />
          </div>
        </section>
        <section className="section overflow-hidden">
          <div className="w-layout-blockcontainer container about-intro w-container">
            <div className="content-wrapper about-intro">
              <div className="w-layout-grid heading-grid center-two-rows tablet-flex-center">
                <div id="w-node-_7cc73a24-fb92-aef6-c4f0-79e86305a424-ab1c4037" className="grid-block">
                  <div className="text-box">
                    <h2 words-slide-up="" text-split="" className="h2-heading no-margin large">Build better. Period.</h2>
                  </div>
                </div>
              </div>
              <div stagger="0.2" scale-bounce="" duration="0.6" className="images-container about-intro">
                <div className="about-intro-image-wrapper intro-03">
                  <img
                    sizes="(max-width: 767px) 100vw, (max-width: 991px) 727.984375px, 939.9921875px"
                    srcSet="/images/pexels-lucasandrade-12488378-1-p-500.jpg 500w, /images/pexels-lucasandrade-12488378-1-p-800.jpg 800w, /images/pexels-lucasandrade-12488378-1-p-1080.jpg 1080w, /images/pexels-lucasandrade-12488378-1-p-1600.jpg 1600w, /images/pexels-lucasandrade-12488378-1-p-2000.jpg 2000w, /images/pexels-lucasandrade-12488378-1-p-2600.jpg 2600w, /images/pexels-lucasandrade-12488378-1-p-3200.jpg 3200w, /images/snaxx-man-eating-chips-beach.jpg 5146w"
                    alt="A LatPax customer taking a break outdoors."
                    src="/images/snaxx-man-eating-chips-beach.jpg"
                    loading="lazy"
                    className="content-image _100-full cover"
                  />
                </div>
                <div className="about-intro-image-wrapper intro-01">
                  <img
                    sizes="(max-width: 767px) 100vw, (max-width: 991px) 727.9921875px, 939.9921875px"
                    srcSet="/images/pexels-polina-tankilevitch-4109138-1-p-500.jpg 500w, /images/pexels-polina-tankilevitch-4109138-1-p-800.jpg 800w, /images/pexels-polina-tankilevitch-4109138-1-p-1080.jpg 1080w, /images/pexels-polina-tankilevitch-4109138-1-p-1600.jpg 1600w, /images/pexels-polina-tankilevitch-4109138-1-p-2000.jpg 2000w, /images/pexels-polina-tankilevitch-4109138-1-p-2600.jpg 2600w, /images/snaxx-chips-and-pizza-table.jpg 3000w"
                    alt="A relaxed work-break spread on the table."
                    src="/images/snaxx-chips-and-pizza-table.jpg"
                    loading="lazy"
                    className="content-image _100-full cover"
                  />
                </div>
                <div className="about-intro-image-wrapper intro-02">
                  <img
                    sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px"
                    srcSet="/images/pexels-andres-ayrton-6550818-p-500.jpg 500w, /images/pexels-andres-ayrton-6550818-p-800.jpg 800w, /images/pexels-andres-ayrton-6550818-p-1080.jpg 1080w, /images/pexels-andres-ayrton-6550818-p-1600.jpg 1600w, /images/pexels-andres-ayrton-6550818-p-2000.jpg 2000w, /images/pexels-andres-ayrton-6550818-p-2600.jpg 2600w, /images/pexels-andres-ayrton-6550818-p-3200.jpg 3200w, /images/snaxx-woman-eating-chips-from-bag.jpg 4000w"
                    alt="A LatPax customer unwinding after a long build."
                    src="/images/snaxx-woman-eating-chips-from-bag.jpg"
                    loading="lazy"
                    className="content-image _100-full cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section overflow-hidden">
          <div className="w-layout-blockcontainer container about-below-intro w-container">
            <div className="content-wrapper about-hero">
              <div className="w-layout-grid about-content-grid">
                <div id="w-node-_9b23011a-252b-7704-387b-04cad8805976-ab1c4037" className="grid-block">
                  <div className="text-box">
                    <h2 duration="0.3" text-split="" lines-drop="" className="h2-heading no-margin small-paragraph-size">LatPax is made for everyday builds. Bold resources, production-ready assets, &amp; pax that don’t ask you to settle. No overthinking. Just downloads that ship.</h2>
                    <div className="w-layout-grid content-grid about-chip-intro">
                      <div className="grid-block">
                        <div duration="0.5" scale-up="" className="image-wrapper chip-01-about">
                          <img
                            src="/Dev_Pack_1.png"
                            loading="lazy"
                            alt="The LatPax Dev Pack — production-ready website source code."
                            className="content-image _100-full"
                          />
                        </div>
                      </div>
                      <div id="w-node-_9d5b42f4-8c18-89e6-3ebf-9e92979fb101-ab1c4037" className="grid-block">
                        <div duration="0.6" slide-blur-fade-down="" className="text-box">
                          <p className="paragraph no-margin">Most stores make you choose—between quality and speed, convenience and craft. LatPax skips the trade-offs. We build pax that are meant to be used, not wrestled with, with assets that feel familiar but save you more time than you expect.<br /><br />Whether it’s a quick fix, a late-night sprint, or something to ship with your team, LatPax fits into real work. No fluff, no filler, no overthinking—just resources you’ll actually want to open again.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="wave-lottie-animation below" data-w-id="e99cc060-c5ca-9652-5f26-7311af44498a" data-animation-type="lottie" data-src="documents/snaxx-red-wave-animation.json" data-loop="1" data-direction="1" data-autoplay="1" data-is-ix2-target="0" data-renderer="svg" data-default-duration="0" data-duration="0" data-loading="eager" />
        </section>
        <section className="section red">
          <div className="w-layout-blockcontainer container about-accordion w-container">
            <div className="content-wrapper about-accordion">
              <div className="w-layout-grid heading-grid">
                <div id="w-node-_89654ed2-dbe7-a226-a6f3-cab8b52698b6-ab1c4037" className="grid-block">
                  <div className="text-box">
                    <h2 words-slide-up="" text-split="" className="h2-heading no-margin large">Our values</h2>
                  </div>
                </div>
              </div>
              <div stagger="0.12" slide-up="" duration="0.4" className="accordion-container">
                <div data-delay="0" data-hover="false" className="accordion-item with-line _01 w-dropdown">
                  <div className="accordion-toggle-about w-dropdown-toggle">
                    <div className="accordion-content-container">
                      <div className="accordion-content-wrapper">
                        <div className="w-layout-grid accordion-grid">
                          <div id="w-node-b9554b62-f6b5-2d4d-2137-4f71cf05e3dd-ab1c4037" className="accordion-grid-block">
                            <div className="accordion-number">/01</div>
                          </div>
                          <div id="w-node-b9554b62-f6b5-2d4d-2137-4f71cf05e3e0-ab1c4037" className="accordion-grid-block">
                            <div className="accordion-title">BOLD BY DEFAULT<br /><span className="accordion-small-text">Quality comes first</span></div>
                          </div>
                          <p id="w-node-b9554b62-f6b5-2d4d-2137-4f71cf05e3e6-ab1c4037" className="accordion-paragraph">We don’t believe quality should be optional. Too many resource pax promise the world and deliver something thin, generic, or forgettable. LatPax starts from the opposite place. Craft isn’t an add-on—it’s the foundation. Every template, every component, every asset exists to make sure the value actually shows up.<br /></p>
                        </div>
                      </div>
                      <div className="accordion-svg-icon w-embed"><svg width="35" height="35" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M11.9998 15L7.75684 10.757L9.17184 9.34302L11.9998 12.172L14.8278 9.34302L16.2428 10.757L11.9998 15Z" fill="currentColor" />
                        </svg></div>
                    </div>
                  </div>
                  <nav className="bottom-accordion-content-container w-dropdown-list">
                    <div className="accordion-bottom-content-wrapper">
                      <div className="w-layout-grid accordion-grid inside">
                        <div id="w-node-b9554b62-f6b5-2d4d-2137-4f71cf05e3ee-ab1c4037" className="accordion-grid-block none-tablet" />
                        <div id="w-node-b9554b62-f6b5-2d4d-2137-4f71cf05e3ef-ab1c4037" className="accordion-grid-block none-tablet" />
                        <p id="w-node-b9554b62-f6b5-2d4d-2137-4f71cf05e3f0-ab1c4037" className="accordion-paragraph"><br />That means leaning into what makes an asset genuinely useful instead of cutting corners. It means downloads that work the way you expect them to, without guessing or disappointment. If it doesn’t deliver real value, it doesn’t belong in the pack. Simple as that.</p>
                      </div>
                    </div>
                  </nav>
                </div>
                <div data-delay="0" data-hover="false" className="accordion-item with-line _01 w-dropdown">
                  <div className="accordion-toggle-about w-dropdown-toggle">
                    <div className="accordion-content-container">
                      <div className="accordion-content-wrapper">
                        <div className="w-layout-grid accordion-grid">
                          <div id="w-node-f0a4f8e7-adaf-340f-2b67-38ee8be810c1-ab1c4037" className="accordion-grid-block">
                            <div className="accordion-number">/02</div>
                          </div>
                          <div id="w-node-f0a4f8e7-adaf-340f-2b67-38ee8be810c4-ab1c4037" className="accordion-grid-block">
                            <div className="accordion-title">KEEP IT SIMPLE<br /><span className="accordion-small-text">No overthinking required</span></div>
                          </div>
                          <p id="w-node-f0a4f8e7-adaf-340f-2b67-38ee8be810ca-ab1c4037" className="accordion-paragraph">Getting to work should feel easy. You shouldn’t need a backstory, a rulebook, or a moment of justification before opening a pack. We strip away the noise and focus on what matters—clean files, reliable quality, and resources that feel familiar in the best way.<br /></p>
                        </div>
                      </div>
                      <div className="accordion-svg-icon w-embed"><svg width="35" height="35" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M11.9998 15L7.75684 10.757L9.17184 9.34302L11.9998 12.172L14.8278 9.34302L16.2428 10.757L11.9998 15Z" fill="currentColor" />
                        </svg></div>
                    </div>
                  </div>
                  <nav className="bottom-accordion-content-container w-dropdown-list">
                    <div className="accordion-bottom-content-wrapper">
                      <div className="w-layout-grid accordion-grid inside">
                        <div id="w-node-f0a4f8e7-adaf-340f-2b67-38ee8be810d1-ab1c4037" className="accordion-grid-block none-tablet" />
                        <div id="w-node-f0a4f8e7-adaf-340f-2b67-38ee8be810d2-ab1c4037" className="accordion-grid-block none-tablet" />
                        <p id="w-node-f0a4f8e7-adaf-340f-2b67-38ee8be810d3-ab1c4037" className="accordion-paragraph"><br />That clarity shows up in everything we do, from how LatPax is organized to how it fits into your workflow. No trends to chase, no unnecessary complexity. Just straightforward choices made well, so opening LatPax always feels natural and uncomplicated.</p>
                      </div>
                    </div>
                  </nav>
                </div>
                <div data-delay="0" data-hover="false" className="accordion-item with-line _01 w-dropdown">
                  <div className="accordion-toggle-about w-dropdown-toggle">
                    <div className="accordion-content-container">
                      <div className="accordion-content-wrapper">
                        <div className="w-layout-grid accordion-grid">
                          <div id="w-node-_96c9f87c-a3ce-1a32-fce2-7588f0cbf6bc-ab1c4037" className="accordion-grid-block">
                            <div className="accordion-number">/03</div>
                          </div>
                          <div id="w-node-_96c9f87c-a3ce-1a32-fce2-7588f0cbf6bf-ab1c4037" className="accordion-grid-block">
                            <div className="accordion-title">MADE FOR REAL LIFE<br /><span className="accordion-small-text">Build how you want</span></div>
                          </div>
                          <p id="w-node-_96c9f87c-a3ce-1a32-fce2-7588f0cbf6c5-ab1c4037" className="accordion-paragraph">LatPax isn’t built for a highlight reel—it’s built for everyday work. The quick fix. The late-night sprint. The files shared across the team. We design our pax to fit into real routines, not idealized versions of how people build.<br /></p>
                        </div>
                      </div>
                      <div className="accordion-svg-icon w-embed"><svg width="35" height="35" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M11.9998 15L7.75684 10.757L9.17184 9.34302L11.9998 12.172L14.8278 9.34302L16.2428 10.757L11.9998 15Z" fill="currentColor" />
                        </svg></div>
                    </div>
                  </div>
                  <nav className="bottom-accordion-content-container w-dropdown-list">
                    <div className="accordion-bottom-content-wrapper">
                      <div className="w-layout-grid accordion-grid inside">
                        <div id="w-node-_96c9f87c-a3ce-1a32-fce2-7588f0cbf6cc-ab1c4037" className="accordion-grid-block none-tablet" />
                        <div id="w-node-_96c9f87c-a3ce-1a32-fce2-7588f0cbf6cd-ab1c4037" className="accordion-grid-block none-tablet" />
                        <p id="w-node-_96c9f87c-a3ce-1a32-fce2-7588f0cbf6ce-ab1c4037" className="accordion-paragraph"><br />That means meeting deadlines where they actually happen and making resources you’ll reach for again, not just once. LatPax is there when you want something solid, familiar, and worth it—without changing how you work or asking you to compromise.</p>
                      </div>
                    </div>
                  </nav>
                </div>
              </div>
            </div>
          </div>
          <div className="wave-lottie-animation below" data-w-id="bcca670d-8b2d-ba59-1ee8-9041e94d89a0" data-animation-type="lottie" data-src="documents/snaxx-white-wave-animation.json" data-loop="1" data-direction="1" data-autoplay="1" data-is-ix2-target="0" data-renderer="svg" data-default-duration="0" data-duration="0" data-loading="eager" />
        </section>

      </div>
      <section className="section">
        <div className="w-layout-blockcontainer container instagram w-container">
          <div className="w-layout-grid heading-grid home-reviews">
            <div id="w-node-_1cd62530-a228-64a6-65c2-446b2a1b5bd9-2a1b5bd6" className="grid-block">
              <div className="heading-text-box social">
                <h2 words-slide-up="" text-split="" className="h2-heading no-margin large">Feed your feed</h2>
                <div delay="0.2" scale-up="" duration="0.5" className="insta-handle">
                  <div className="insta-handle-text">@latpax</div>
                </div>
              </div>
            </div>
          </div>
          <div className="marquee-main-content-container">
            <div className="marquee-horizontal-wrap alternate">
              <div className="marquee-horizontal-panel-alternate-01">
                <div className="social-image-wrap instapost"><img className="content-image _100-full absolute-cover" src="/images/snaxx-eating-chip-closeup.jpg" width="250" height="250" alt="A snapshot from the LatPax maker community." decoding="async" sizes="(max-width: 479px) 100vw, 250px" loading="lazy" srcSet="/images/120897-p-500.jpg 500w, /images/120897-p-800.jpg 800w, /images/snaxx-eating-chip-closeup.jpg 1000w" /></div>
                <div className="social-image-wrap instapost"><img className="content-image _100-full absolute-cover" src="/images/snaxx-hand-reaching-into-chip-bowl.jpg" width="250" height="250" alt="Designers putting a LatPax pack to work." decoding="async" sizes="(max-width: 479px) 100vw, 250px" loading="lazy" srcSet="/images/159500-p-500.jpg 500w, /images/159500-p-800.jpg 800w, /images/snaxx-hand-reaching-into-chip-bowl.jpg 1000w" /></div>
                <div className="social-image-wrap instapost"><img className="content-image _100-full absolute-cover" src="/images/snaxx-man-surprised-by-chips.jpg" width="250" height="250" alt="Behind the scenes with the LatPax team." decoding="async" sizes="(max-width: 479px) 100vw, 250px" loading="lazy" srcSet="/images/51416-p-500.jpg 500w, /images/51416-p-800.jpg 800w, /images/snaxx-man-surprised-by-chips.jpg 1000w" /></div>
                <div className="social-image-wrap instapost"><img className="content-image _100-full absolute-cover" src="/images/snaxx-woman-holding-chip-bowl.jpg" width="250" height="250" alt="A LatPax customer sharing their latest build." decoding="async" sizes="(max-width: 479px) 100vw, 250px" loading="lazy" srcSet="/images/602900-p-500.jpg 500w, /images/602900-p-800.jpg 800w, /images/602900-p-1080.jpg 1080w, /images/snaxx-woman-holding-chip-bowl.jpg 1500w" /></div>
                <div className="social-image-wrap instapost"><img className="content-image _100-full absolute-cover" src="/images/snaxx-ridged-chips-spilling.jpg" width="250" height="250" alt="Assets from a LatPax pack in action." decoding="async" sizes="(max-width: 479px) 100vw, 250px" loading="lazy" srcSet="/images/97195-p-500.jpg 500w, /images/97195-p-800.jpg 800w, /images/snaxx-ridged-chips-spilling.jpg 1000w" /></div>
                <div className="social-image-wrap instapost"><img className="content-image _100-full absolute-cover" src="/images/snaxx-hand-grabbing-chips-red-background.jpg" width="250" height="250" alt="The LatPax community, doing their thing." decoding="async" sizes="(max-width: 479px) 100vw, 250px" loading="lazy" srcSet="/images/26630290-p-500.jpg 500w, /images/snaxx-hand-grabbing-chips-red-background.jpg 667w" /></div>
              </div>
              <div className="marquee-horizontal-panel-alternate-01">
                <div className="social-image-wrap instapost"><img className="content-image _100-full absolute-cover" src="/images/snaxx-eating-chip-closeup.jpg" width="250" height="250" alt="A snapshot from the LatPax maker community." decoding="async" sizes="(max-width: 479px) 100vw, 250px" loading="lazy" srcSet="/images/120897-p-500.jpg 500w, /images/120897-p-800.jpg 800w, /images/snaxx-eating-chip-closeup.jpg 1000w" /></div>
                <div className="social-image-wrap instapost"><img className="content-image _100-full absolute-cover" src="/images/snaxx-hand-reaching-into-chip-bowl.jpg" width="250" height="250" alt="Designers putting a LatPax pack to work." decoding="async" sizes="(max-width: 479px) 100vw, 250px" loading="lazy" srcSet="/images/159500-p-500.jpg 500w, /images/159500-p-800.jpg 800w, /images/snaxx-hand-reaching-into-chip-bowl.jpg 1000w" /></div>
                <div className="social-image-wrap instapost"><img className="content-image _100-full absolute-cover" src="/images/snaxx-man-surprised-by-chips.jpg" width="250" height="250" alt="Behind the scenes with the LatPax team." decoding="async" sizes="(max-width: 479px) 100vw, 250px" loading="lazy" srcSet="/images/51416-p-500.jpg 500w, /images/51416-p-800.jpg 800w, /images/snaxx-man-surprised-by-chips.jpg 1000w" /></div>
                <div className="social-image-wrap instapost"><img className="content-image _100-full absolute-cover" src="/images/snaxx-woman-holding-chip-bowl.jpg" width="250" height="250" alt="A LatPax customer sharing their latest build." decoding="async" sizes="(max-width: 479px) 100vw, 250px" loading="lazy" srcSet="/images/602900-p-500.jpg 500w, /images/602900-p-800.jpg 800w, /images/602900-p-1080.jpg 1080w, /images/snaxx-woman-holding-chip-bowl.jpg 1500w" /></div>
                <div className="social-image-wrap instapost"><img className="content-image _100-full absolute-cover" src="/images/snaxx-ridged-chips-spilling.jpg" width="250" height="250" alt="Assets from a LatPax pack in action." decoding="async" sizes="(max-width: 479px) 100vw, 250px" loading="lazy" srcSet="/images/97195-p-500.jpg 500w, /images/97195-p-800.jpg 800w, /images/snaxx-ridged-chips-spilling.jpg 1000w" /></div>
                <div className="social-image-wrap instapost"><img className="content-image _100-full absolute-cover" src="/images/snaxx-hand-grabbing-chips-red-background.jpg" width="250" height="250" alt="The LatPax community, doing their thing." decoding="async" sizes="(max-width: 479px) 100vw, 250px" loading="lazy" srcSet="/images/26630290-p-500.jpg 500w, /images/snaxx-hand-grabbing-chips-red-background.jpg 667w" /></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="w-layout-blockcontainer container cta-bottom w-container">
          <div duration="0.4" scale-up="" className="image-wrapper diamond-star-02">
            <img src="/images/snaxx-red-diamond-accent.svg" loading="lazy" alt="" className="nav-logo-header" />
          </div>
          <div duration="0.4" scale-up="" className="image-wrapper diamond-star-01">
            <img src="/images/snaxx-yellow-diamond-accent.svg" loading="lazy" alt="" className="nav-logo-header" />
          </div>
          <div className="cta-content-large">
            <div className="column-small column-center">
              <h2 words-slide-up="" text-split="" className="h2-heading two-column">GET 15% OFF YOUR FIRST PACK.</h2>
              <div duration="0.6" slide-blur-fade-down="" className="text-box">
                <p className="paragraph no-margin">Be the first to know and get in-depth articles about LatPax.</p>
              </div>
            </div>
            <div className="form-block w-form">
              <form id="email-form" name="email-form" data-name="Email Form" method="get" className="cta-column" data-wf-page-id="6a4b859f6f0062f5ab1c4037" data-wf-element-id="1a208f3d-8f82-d11d-cb51-168a9677339e">
                <div stagger="0.12" slide-up="" duration="0.4" className="form-row"><input className="form-text-field-rounded w-input" maxLength="256" name="Newsletter-Email" data-name="Newsletter Email" placeholder="Enter Your Email..." type="email" id="Newsletter-Email" /><input type="submit" data-wait="Please wait..." className="submitt-form-button w-button" value="Subscribe" /></div>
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
