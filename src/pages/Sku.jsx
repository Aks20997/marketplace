import Layout from '../components/Layout.jsx'

// Ported from reference/detail_sku.html — the LatPax product "SKU" system page.
// The Webflow export of this template page has NO static body content: its
// entire <body> is just script tags (jQuery, webflow.js, GSAP, and the shared
// nav / blob-button interaction code), all of which live in <Layout> already.
// There is nothing between the nav and the footer to port, so the page renders
// an empty .page-wrapper. Nav and Footer are supplied by <Layout>.
export default function Sku() {
  return (
    <Layout>
      <div className="page-wrapper" />
    </Layout>
  )
}
