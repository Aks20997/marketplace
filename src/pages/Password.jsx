import Layout from '../components/Layout.jsx'

// Ported from reference/401.html — the LatPax "password protected" utility page.
export default function Password() {
  return (
    <Layout>
      <div className="utility-page-wrap">
        <div className="utility-page-content w-password-page w-form">
          <form
            action="/.wf_auth"
            method="post"
            id="email-form"
            name="email-form"
            data-name="Email Form"
            className="utility-page-form w-password-page"
            data-wf-page-id="6a4b859f6f0062f5ab1c402c"
            data-wf-element-id="6766e5997d41252d977216ce00000000000c"
          >
            <h1 className="h1-heading password">Protected Page</h1>
            <div className="password-form-wrapper general-container">
              <label htmlFor="pass" className="w-password-page">
                Password
              </label>
              <input
                className="utility-input w-password-page w-input"
                autoFocus
                maxLength="256"
                name="pass"
                data-name="field"
                placeholder="Enter your password"
                type="password"
                id="pass"
              />
              <input
                type="submit"
                data-wait="Please wait..."
                className="button utility w-password-page w-button"
                value="Submit"
              />
            </div>
            <div className="w-password-page w-form-fail">
              <div>Incorrect password. Please try again.</div>
            </div>
            <div className="w-password-page w-embed w-script u-hidden">
              <input type="hidden" name="path" defaultValue="<%WF_FORM_VALUE_PATH%>" />
              <input type="hidden" name="page" defaultValue="<%WF_FORM_VALUE_PAGE%>" />
            </div>
          </form>
        </div>
      </div>
    </Layout>
  )
}
