import Layout from '../components/Layout.jsx'

// Ported from reference/contact.html — the LatPax "contact" page.
// Instagram feed product shots are mapped in order to the six pax.
const feedPacks = [
  { image: '/Adobe_Pack_1.png', alt: 'LatPax Adobe Pack — layered PSD & AI templates.' },
  { image: '/Dev_Pack_1.png', alt: 'LatPax Dev Pack — production-ready website source code.' },
  { image: '/Social_Pack_1.png', alt: 'LatPax Social Pack — social media templates.' },
  { image: '/UI_UX_Pack_1.png', alt: 'LatPax UI/UX Pack — Figma UI kits.' },
  { image: '/Video_Pack_1.png', alt: 'LatPax Video Pack — video & motion assets.' },
  { image: '/Latpax_Green_1.png', alt: 'LatPax Consultant Pack — strategy playbooks.' },
]

export default function Contact() {
  return (
    <Layout>
      <div className="page-wrapper">
        <section className="section red overflow-hidden">
          <div className="w-layout-blockcontainer container contact-body w-container">
            <div className="contact-page-image-wrapper">
              <img
                loading="lazy"
                src="/Adobe_Pack_1.png"
                alt="LatPax Adobe Pack — a booster pack of premium design resources."
                className="content-image _100 contact-hero-image"
              />
            </div>
            <div className="contact-form-right">
              <div className="text-box">
                <h1 className="h1-heading contact-hero">Contact us</h1>
              </div>
              <div className="contact-form-container">
                <div className="contact-page-form w-form">
                  <form
                    id="email-form"
                    name="email-form"
                    data-name="Email Form"
                    method="get"
                    className="contact-form-main"
                    data-wf-page-id="6a4b859f6f0062f5ab1c402f"
                    data-wf-element-id="581ba60b-25e3-7742-dac9-5d459daf1af6"
                  >
                    <div className="w-layout-grid form-input-grid">
                      <input
                        className="form-input-main alternate w-node-_581ba60b-25e3-7742-dac9-5d459daf1af8-ab1c402f w-input"
                        maxLength="256"
                        name="First-Name"
                        data-name="First Name"
                        placeholder="First Name"
                        type="text"
                        id="First-Name"
                      />
                      <input
                        className="form-input-main alternate w-node-_581ba60b-25e3-7742-dac9-5d459daf1af9-ab1c402f w-input"
                        maxLength="256"
                        name="Last-Name"
                        data-name="Last Name"
                        placeholder="Last Name"
                        type="text"
                        id="Last-Name"
                      />
                    </div>
                    <input
                      className="form-input-main alternate w-input"
                      maxLength="256"
                      name="Phone"
                      data-name="Phone"
                      placeholder="Phone number"
                      type="tel"
                      id="Phone"
                      required
                    />
                    <input
                      className="form-input-main alternate w-input"
                      maxLength="256"
                      name="email"
                      data-name="Email"
                      placeholder="Email address"
                      type="email"
                      id="email"
                      required
                    />
                    <input
                      className="form-input-main alternate w-input"
                      maxLength="256"
                      name="Company"
                      data-name="Company"
                      placeholder="Company"
                      type="text"
                      id="Company"
                      required
                    />
                    <textarea
                      id="Message"
                      name="Message"
                      maxLength="5000"
                      data-name="Message"
                      placeholder="Message here"
                      className="form-input-main alternate text-area w-input"
                    />
                    <input
                      type="submit"
                      data-wait="Please wait..."
                      className="contact-submit-button w-button"
                      value="Submit"
                    />
                  </form>
                  <div className="message-success w-form-done">
                    <div>Thank you! Your submission has been received!</div>
                  </div>
                  <div className="message-error w-form-fail">
                    <div>Oops! Something went wrong while submitting the form.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <section className="section">
        <div className="w-layout-blockcontainer container cta-bottom w-container">
          <div duration="0.4" scale-up="" className="image-wrapper diamond-star-02">
            <img
              src="/images/snaxx-red-diamond-accent.svg"
              loading="lazy"
              alt=""
              className="nav-logo-header"
            />
          </div>
          <div duration="0.4" scale-up="" className="image-wrapper diamond-star-01">
            <img
              src="/images/snaxx-yellow-diamond-accent.svg"
              loading="lazy"
              alt=""
              className="nav-logo-header"
            />
          </div>
          <div className="cta-content-large">
            <div className="column-small column-center">
              <h2 words-slide-up="" text-split="" className="h2-heading two-column">
                GET 15% OFF YOUR FIRST ORDER.
              </h2>
              <div duration="0.6" slide-blur-fade-down="" className="text-box">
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
                data-wf-page-id="6a4b859f6f0062f5ab1c402f"
                data-wf-element-id="1a208f3d-8f82-d11d-cb51-168a9677339e"
              >
                <div stagger="0.12" slide-up="" duration="0.4" className="form-row">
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
      <section className="section">
        <div className="w-layout-blockcontainer container instagram w-container">
          <div className="w-layout-grid heading-grid home-reviews">
            <div
              id="w-node-_1cd62530-a228-64a6-65c2-446b2a1b5bd9-2a1b5bd6"
              className="grid-block"
            >
              <div className="heading-text-box social">
                <h2 words-slide-up="" text-split="" className="h2-heading no-margin large">
                  Feed your feed
                </h2>
                <div delay="0.2" scale-up="" duration="0.5" className="insta-handle">
                  <div className="insta-handle-text">@latpax</div>
                </div>
              </div>
            </div>
          </div>
          <div className="marquee-main-content-container">
            <div className="marquee-horizontal-wrap alternate">
              <div className="marquee-horizontal-panel-alternate-01">
                {feedPacks.map((p) => (
                  <div key={`a-${p.image}`} className="social-image-wrap instapost">
                    <img
                      className="content-image _100-full absolute-cover"
                      src={p.image}
                      width="250"
                      height="250"
                      alt={p.alt}
                      decoding="async"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
              <div className="marquee-horizontal-panel-alternate-01">
                {feedPacks.map((p) => (
                  <div key={`b-${p.image}`} className="social-image-wrap instapost">
                    <img
                      className="content-image _100-full absolute-cover"
                      src={p.image}
                      width="250"
                      height="250"
                      alt={p.alt}
                      decoding="async"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
