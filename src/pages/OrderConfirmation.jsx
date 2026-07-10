import Layout from '../components/Layout.jsx'

// Ported from reference/order-confirmation.html — the LatPax order-confirmation
// page. This is Webflow's stock commerce order-summary markup (no nav, footer,
// page-wrapper, images, links, or reveal animations of its own). The two
// Webflow `text/x-wf-template` script tags are dropped (React doesn't run the
// Webflow commerce runtime); the surrounding collection divs are kept.
export default function OrderConfirmation() {
  return (
    <Layout>
      <div
        data-node-type="commerce-order-confirmation-wrapper"
        data-wf-order-query=""
        data-wf-page-link-href-prefix=""
        className="w-commerce-commerceorderconfirmationcontainer"
      >
        <div className="w-commerce-commercelayoutcontainer w-container">
          <div className="w-commerce-commercelayoutmain">
            <div className="w-commerce-commercecheckoutcustomerinfosummarywrapper">
              <div className="w-commerce-commercecheckoutsummaryblockheader block-header">
                <h2 className="checkout-h2">Customer Information</h2>
              </div>
              <fieldset className="w-commerce-commercecheckoutblockcontent">
                <div className="w-commerce-commercecheckoutrow">
                  <div className="w-commerce-commercecheckoutcolumn">
                    <div className="w-commerce-commercecheckoutsummaryitem">
                      <label className="w-commerce-commercecheckoutsummarylabel">
                        Email
                      </label>
                      <div></div>
                    </div>
                  </div>
                  <div className="w-commerce-commercecheckoutcolumn">
                    <div className="w-commerce-commercecheckoutsummaryitem">
                      <label className="w-commerce-commercecheckoutsummarylabel">
                        Shipping Address
                      </label>
                      <div></div>
                      <div></div>
                      <div></div>
                      <div className="w-commerce-commercecheckoutsummaryflexboxdiv">
                        <div className="w-commerce-commercecheckoutsummarytextspacingondiv"></div>
                        <div className="w-commerce-commercecheckoutsummarytextspacingondiv"></div>
                        <div className="w-commerce-commercecheckoutsummarytextspacingondiv"></div>
                      </div>
                      <div></div>
                    </div>
                  </div>
                </div>
              </fieldset>
            </div>
            <div className="w-commerce-commercecheckoutshippingsummarywrapper">
              <div className="w-commerce-commercecheckoutsummaryblockheader block-header">
                <h2 className="checkout-h2">Shipping Method</h2>
              </div>
              <fieldset className="w-commerce-commercecheckoutblockcontent">
                <div className="w-commerce-commercecheckoutrow">
                  <div className="w-commerce-commercecheckoutcolumn">
                    <div className="w-commerce-commercecheckoutsummaryitem">
                      <div></div>
                      <div></div>
                    </div>
                  </div>
                </div>
              </fieldset>
            </div>
            <div className="w-commerce-commercecheckoutpaymentsummarywrapper">
              <div className="w-commerce-commercecheckoutsummaryblockheader block-header">
                <h2 className="checkout-h2">Payment Info</h2>
              </div>
              <fieldset className="w-commerce-commercecheckoutblockcontent">
                <div className="w-commerce-commercecheckoutrow">
                  <div className="w-commerce-commercecheckoutcolumn">
                    <div className="w-commerce-commercecheckoutsummaryitem">
                      <label className="w-commerce-commercecheckoutsummarylabel">
                        Payment Info
                      </label>
                      <div className="w-commerce-commercecheckoutsummaryflexboxdiv">
                        <div className="w-commerce-commercecheckoutsummarytextspacingondiv"></div>
                        <div className="w-commerce-commercecheckoutsummarytextspacingondiv"></div>
                      </div>
                      <div className="w-commerce-commercecheckoutsummaryflexboxdiv">
                        <div></div>
                        <div> / </div>
                        <div></div>
                      </div>
                    </div>
                  </div>
                  <div className="w-commerce-commercecheckoutcolumn">
                    <div className="w-commerce-commercecheckoutsummaryitem">
                      <label className="w-commerce-commercecheckoutsummarylabel">
                        Billing Address
                      </label>
                      <div></div>
                      <div></div>
                      <div></div>
                      <div className="w-commerce-commercecheckoutsummaryflexboxdiv">
                        <div className="w-commerce-commercecheckoutsummarytextspacingondiv"></div>
                        <div className="w-commerce-commercecheckoutsummarytextspacingondiv"></div>
                        <div className="w-commerce-commercecheckoutsummarytextspacingondiv"></div>
                      </div>
                      <div></div>
                    </div>
                  </div>
                </div>
              </fieldset>
            </div>
            <div className="w-commerce-commercecheckoutorderitemswrapper">
              <div className="w-commerce-commercecheckoutsummaryblockheader block-header">
                <h2 className="checkout-h2">Items in Order</h2>
              </div>
              <fieldset className="w-commerce-commercecheckoutblockcontent">
                <div
                  role="list"
                  className="w-commerce-commercecheckoutorderitemslist"
                  data-wf-collection="database.commerceOrder.userItems"
                  data-wf-template-id="wf-template-695ad45111e774c598e0d650000000000051"
                ></div>
              </fieldset>
            </div>
          </div>
          <div className="w-commerce-commercelayoutsidebar">
            <div className="w-commerce-commercecheckoutordersummarywrapper">
              <div className="w-commerce-commercecheckoutsummaryblockheader block-header">
                <h2 className="checkout-h2">Order Summary</h2>
              </div>
              <fieldset className="w-commerce-commercecheckoutblockcontent">
                <div className="w-commerce-commercecheckoutsummarylineitem">
                  <div>Subtotal</div>
                  <div></div>
                </div>
                <div
                  className="w-commerce-commercecheckoutordersummaryextraitemslist"
                  data-wf-collection="database.commerceOrder.extraItems"
                  data-wf-template-id="wf-template-695ad45111e774c598e0d65000000000006b"
                >
                  <div className="w-commerce-commercecheckoutordersummaryextraitemslistitem">
                    <div></div>
                    <div></div>
                  </div>
                </div>
                <div className="w-commerce-commercecheckoutsummarylineitem">
                  <div>Total</div>
                  <div className="w-commerce-commercecheckoutsummarytotal"></div>
                </div>
              </fieldset>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
