import Layout from '../components/Layout.jsx'

// Ported from reference/checkout.html — the LatPax secure checkout page.
// This export is a plain Webflow commerce checkout form: no nav/footer,
// no product shots, and no snack copy in the body, so there is nothing to
// rebrand or swap here — only the HTML→JSX translation and moving the
// reference's inline styles onto the existing u-* utility classes.

// Country options shared by the shipping and billing address selectors.
const COUNTRIES = [
  ['AF', 'Afghanistan'],
  ['AX', 'Aland Islands'],
  ['AL', 'Albania'],
  ['DZ', 'Algeria'],
  ['AS', 'American Samoa'],
  ['AD', 'Andorra'],
  ['AO', 'Angola'],
  ['AI', 'Anguilla'],
  ['AG', 'Antigua and Barbuda'],
  ['AR', 'Argentina'],
  ['AM', 'Armenia'],
  ['AW', 'Aruba'],
  ['AU', 'Australia'],
  ['AT', 'Austria'],
  ['AZ', 'Azerbaijan'],
  ['BS', 'Bahamas'],
  ['BH', 'Bahrain'],
  ['BD', 'Bangladesh'],
  ['BB', 'Barbados'],
  ['BY', 'Belarus'],
  ['BE', 'Belgium'],
  ['BZ', 'Belize'],
  ['BJ', 'Benin'],
  ['BM', 'Bermuda'],
  ['BT', 'Bhutan'],
  ['BO', 'Bolivia'],
  ['BQ', 'Bonaire, Saint Eustatius and Saba'],
  ['BA', 'Bosnia and Herzegovina'],
  ['BW', 'Botswana'],
  ['BR', 'Brazil'],
  ['IO', 'British Indian Ocean Territory'],
  ['VG', 'British Virgin Islands'],
  ['BN', 'Brunei'],
  ['BG', 'Bulgaria'],
  ['BF', 'Burkina Faso'],
  ['BI', 'Burundi'],
  ['CV', 'Cabo Verde'],
  ['KH', 'Cambodia'],
  ['CM', 'Cameroon'],
  ['CA', 'Canada'],
  ['KY', 'Cayman Islands'],
  ['CF', 'Central African Republic'],
  ['TD', 'Chad'],
  ['CL', 'Chile'],
  ['CN', 'China'],
  ['CX', 'Christmas Island'],
  ['CC', 'Cocos Islands'],
  ['CO', 'Colombia'],
  ['KM', 'Comoros'],
  ['CK', 'Cook Islands'],
  ['CR', 'Costa Rica'],
  ['HR', 'Croatia'],
  ['CU', 'Cuba'],
  ['CW', 'Curacao'],
  ['CY', 'Cyprus'],
  ['CZ', 'Czechia'],
  ['CD', 'Democratic Republic of the Congo'],
  ['DK', 'Denmark'],
  ['DJ', 'Djibouti'],
  ['DM', 'Dominica'],
  ['DO', 'Dominican Republic'],
  ['EC', 'Ecuador'],
  ['EG', 'Egypt'],
  ['SV', 'El Salvador'],
  ['GQ', 'Equatorial Guinea'],
  ['ER', 'Eritrea'],
  ['EE', 'Estonia'],
  ['SZ', 'Eswatini'],
  ['ET', 'Ethiopia'],
  ['FK', 'Falkland Islands'],
  ['FO', 'Faroe Islands'],
  ['FJ', 'Fiji'],
  ['FI', 'Finland'],
  ['FR', 'France'],
  ['GF', 'French Guiana'],
  ['PF', 'French Polynesia'],
  ['TF', 'French Southern Territories'],
  ['GA', 'Gabon'],
  ['GM', 'Gambia'],
  ['GE', 'Georgia'],
  ['DE', 'Germany'],
  ['GH', 'Ghana'],
  ['GI', 'Gibraltar'],
  ['GR', 'Greece'],
  ['GL', 'Greenland'],
  ['GD', 'Grenada'],
  ['GP', 'Guadeloupe'],
  ['GU', 'Guam'],
  ['GT', 'Guatemala'],
  ['GG', 'Guernsey'],
  ['GN', 'Guinea'],
  ['GW', 'Guinea-Bissau'],
  ['GY', 'Guyana'],
  ['HT', 'Haiti'],
  ['HN', 'Honduras'],
  ['HK', 'Hong Kong'],
  ['HU', 'Hungary'],
  ['IS', 'Iceland'],
  ['IN', 'India'],
  ['ID', 'Indonesia'],
  ['IR', 'Iran'],
  ['IQ', 'Iraq'],
  ['IE', 'Ireland'],
  ['IM', 'Isle of Man'],
  ['IL', 'Israel'],
  ['IT', 'Italy'],
  ['CI', 'Ivory Coast'],
  ['JM', 'Jamaica'],
  ['JP', 'Japan'],
  ['JE', 'Jersey'],
  ['JO', 'Jordan'],
  ['KZ', 'Kazakhstan'],
  ['KE', 'Kenya'],
  ['KI', 'Kiribati'],
  ['XK', 'Kosovo'],
  ['KW', 'Kuwait'],
  ['KG', 'Kyrgyzstan'],
  ['LA', 'Laos'],
  ['LV', 'Latvia'],
  ['LB', 'Lebanon'],
  ['LS', 'Lesotho'],
  ['LR', 'Liberia'],
  ['LY', 'Libya'],
  ['LI', 'Liechtenstein'],
  ['LT', 'Lithuania'],
  ['LU', 'Luxembourg'],
  ['MO', 'Macao'],
  ['MG', 'Madagascar'],
  ['MW', 'Malawi'],
  ['MY', 'Malaysia'],
  ['MV', 'Maldives'],
  ['ML', 'Mali'],
  ['MT', 'Malta'],
  ['MH', 'Marshall Islands'],
  ['MQ', 'Martinique'],
  ['MR', 'Mauritania'],
  ['MU', 'Mauritius'],
  ['YT', 'Mayotte'],
  ['MX', 'Mexico'],
  ['FM', 'Micronesia'],
  ['MD', 'Moldova'],
  ['MC', 'Monaco'],
  ['MN', 'Mongolia'],
  ['ME', 'Montenegro'],
  ['MS', 'Montserrat'],
  ['MA', 'Morocco'],
  ['MZ', 'Mozambique'],
  ['MM', 'Myanmar'],
  ['NA', 'Namibia'],
  ['NR', 'Nauru'],
  ['NP', 'Nepal'],
  ['NL', 'Netherlands'],
  ['NC', 'New Caledonia'],
  ['NZ', 'New Zealand'],
  ['NI', 'Nicaragua'],
  ['NE', 'Niger'],
  ['NG', 'Nigeria'],
  ['NU', 'Niue'],
  ['NF', 'Norfolk Island'],
  ['KP', 'North Korea'],
  ['MK', 'North Macedonia'],
  ['MP', 'Northern Mariana Islands'],
  ['NO', 'Norway'],
  ['OM', 'Oman'],
  ['PK', 'Pakistan'],
  ['PW', 'Palau'],
  ['PS', 'Palestinian Territory'],
  ['PA', 'Panama'],
  ['PG', 'Papua New Guinea'],
  ['PY', 'Paraguay'],
  ['PE', 'Peru'],
  ['PH', 'Philippines'],
  ['PN', 'Pitcairn'],
  ['PL', 'Poland'],
  ['PT', 'Portugal'],
  ['PR', 'Puerto Rico'],
  ['QA', 'Qatar'],
  ['CG', 'Republic of the Congo'],
  ['RE', 'Reunion'],
  ['RO', 'Romania'],
  ['RU', 'Russia'],
  ['RW', 'Rwanda'],
  ['BL', 'Saint Barthelemy'],
  ['SH', 'Saint Helena'],
  ['KN', 'Saint Kitts and Nevis'],
  ['LC', 'Saint Lucia'],
  ['MF', 'Saint Martin'],
  ['PM', 'Saint Pierre and Miquelon'],
  ['VC', 'Saint Vincent and the Grenadines'],
  ['WS', 'Samoa'],
  ['SM', 'San Marino'],
  ['ST', 'Sao Tome and Principe'],
  ['SA', 'Saudi Arabia'],
  ['SN', 'Senegal'],
  ['RS', 'Serbia'],
  ['SC', 'Seychelles'],
  ['SL', 'Sierra Leone'],
  ['SG', 'Singapore'],
  ['SX', 'Sint Maarten'],
  ['SK', 'Slovakia'],
  ['SI', 'Slovenia'],
  ['SB', 'Solomon Islands'],
  ['SO', 'Somalia'],
  ['ZA', 'South Africa'],
  ['GS', 'South Georgia and the South Sandwich Islands'],
  ['KR', 'South Korea'],
  ['SS', 'South Sudan'],
  ['ES', 'Spain'],
  ['LK', 'Sri Lanka'],
  ['SD', 'Sudan'],
  ['SR', 'Suriname'],
  ['SJ', 'Svalbard and Jan Mayen'],
  ['SE', 'Sweden'],
  ['CH', 'Switzerland'],
  ['SY', 'Syria'],
  ['TW', 'Taiwan'],
  ['TJ', 'Tajikistan'],
  ['TZ', 'Tanzania'],
  ['TH', 'Thailand'],
  ['TL', 'Timor Leste'],
  ['TG', 'Togo'],
  ['TK', 'Tokelau'],
  ['TO', 'Tonga'],
  ['TT', 'Trinidad and Tobago'],
  ['TN', 'Tunisia'],
  ['TR', 'Turkey'],
  ['TM', 'Turkmenistan'],
  ['TC', 'Turks and Caicos Islands'],
  ['TV', 'Tuvalu'],
  ['VI', 'U.S. Virgin Islands'],
  ['UG', 'Uganda'],
  ['UA', 'Ukraine'],
  ['AE', 'United Arab Emirates'],
  ['GB', 'United Kingdom'],
  ['US', 'United States'],
  ['UM', 'United States Minor Outlying Islands'],
  ['UY', 'Uruguay'],
  ['UZ', 'Uzbekistan'],
  ['VU', 'Vanuatu'],
  ['VA', 'Vatican'],
  ['VE', 'Venezuela'],
  ['VN', 'Vietnam'],
  ['WF', 'Wallis and Futuna'],
  ['EH', 'Western Sahara'],
  ['YE', 'Yemen'],
  ['ZM', 'Zambia'],
  ['ZW', 'Zimbabwe'],
]

function CountryOptions() {
  return COUNTRIES.map(([code, name]) => (
    <option key={code} value={code}>
      {name}
    </option>
  ))
}

export default function Checkout() {
  return (
    <Layout>
      <div className="page-wrapper">
        <div
          data-node-type="commerce-checkout-form-container"
          data-wf-checkout-query=""
          data-wf-page-link-href-prefix=""
          className="w-commerce-commercecheckoutformcontainer"
        >
          <div className="w-commerce-commercelayoutcontainer w-container">
            <div className="w-commerce-commercelayoutmain">
              <div data-node-type="commerce-cart-quick-checkout-actions">
                <a
                  role="button"
                  aria-haspopup="dialog"
                  aria-label="Apple Pay"
                  data-node-type="commerce-cart-apple-pay-button"
                  className="w-commerce-commercecartapplepaybutton u-apple-pay-logo"
                  tabIndex={0}
                >
                  <div />
                </a>
                <a
                  role="button"
                  tabIndex={0}
                  aria-haspopup="dialog"
                  data-node-type="commerce-cart-quick-checkout-button"
                  className="w-commerce-commercecartquickcheckoutbutton u-hidden"
                >
                  <svg
                    className="w-commerce-commercequickcheckoutgoogleicon"
                    xmlns="http://www.w3.org/2000/svg"
                    xmlnsXlink="http://www.w3.org/1999/xlink"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                  >
                    <defs>
                      <polygon
                        id="google-mark-a"
                        points="0 .329 3.494 .329 3.494 7.649 0 7.649"
                      />
                      <polygon
                        id="google-mark-c"
                        points=".894 0 13.169 0 13.169 6.443 .894 6.443"
                      />
                    </defs>
                    <g fill="none" fillRule="evenodd">
                      <path
                        fill="#4285F4"
                        d="M10.5967,12.0469 L10.5967,14.0649 L13.1167,14.0649 C14.6047,12.6759 15.4577,10.6209 15.4577,8.1779 C15.4577,7.6339 15.4137,7.0889 15.3257,6.5559 L7.8887,6.5559 L7.8887,9.6329 L12.1507,9.6329 C11.9767,10.6119 11.4147,11.4899 10.5967,12.0469"
                      />
                      <path
                        fill="#34A853"
                        d="M7.8887,16 C10.0137,16 11.8107,15.289 13.1147,14.067 C13.1147,14.066 13.1157,14.065 13.1167,14.064 L10.5967,12.047 C10.5877,12.053 10.5807,12.061 10.5727,12.067 C9.8607,12.556 8.9507,12.833 7.8887,12.833 C5.8577,12.833 4.1387,11.457 3.4937,9.605 L0.8747,9.605 L0.8747,11.648 C2.2197,14.319 4.9287,16 7.8887,16"
                      />
                      <g transform="translate(0 4)">
                        <mask id="google-mark-b" fill="#fff">
                          <use xlinkHref="#google-mark-a" />
                        </mask>
                        <path
                          fill="#FBBC04"
                          d="M3.4639,5.5337 C3.1369,4.5477 3.1359,3.4727 3.4609,2.4757 L3.4639,2.4777 C3.4679,2.4657 3.4749,2.4547 3.4789,2.4427 L3.4939,0.3287 L0.8939,0.3287 C0.8799,0.3577 0.8599,0.3827 0.8459,0.4117 C-0.2821,2.6667 -0.2821,5.3337 0.8459,7.5887 L0.8459,7.5997 C0.8549,7.6167 0.8659,7.6317 0.8749,7.6487 L3.4939,5.6057 C3.4849,5.5807 3.4729,5.5587 3.4639,5.5337"
                          mask="url(#google-mark-b)"
                        />
                      </g>
                      <mask id="google-mark-d" fill="#fff">
                        <use xlinkHref="#google-mark-c" />
                      </mask>
                      <path
                        fill="#EA4335"
                        d="M0.894,4.3291 L3.478,6.4431 C4.113,4.5611 5.843,3.1671 7.889,3.1671 C9.018,3.1451 10.102,3.5781 10.912,4.3671 L13.169,2.0781 C11.733,0.7231 9.85,-0.0219 7.889,0.0001 C4.941,0.0001 2.245,1.6791 0.894,4.3291"
                        mask="url(#google-mark-d)"
                      />
                    </g>
                  </svg>
                  <svg
                    className="w-commerce-commercequickcheckoutmicrosofticon"
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                  >
                    <g fill="none" fillRule="evenodd">
                      <polygon fill="#F05022" points="7 7 1 7 1 1 7 1" />
                      <polygon fill="#7DB902" points="15 7 9 7 9 1 15 1" />
                      <polygon fill="#00A4EE" points="7 15 1 15 1 9 7 9" />
                      <polygon fill="#FFB700" points="15 15 9 15 9 9 15 9" />
                    </g>
                  </svg>
                  <div>Pay with browser.</div>
                </a>
              </div>
              <form
                data-node-type="commerce-checkout-customer-info-wrapper"
                className="w-commerce-commercecheckoutcustomerinfowrapper"
              >
                <div className="w-commerce-commercecheckoutblockheader block-header">
                  <h2 className="checkout-h2">Customer Info</h2>
                  <div>* Required</div>
                </div>
                <fieldset className="w-commerce-commercecheckoutblockcontent">
                  <label
                    htmlFor="wf-ecom-email"
                    className="w-commerce-commercecheckoutlabel"
                  >
                    Email *
                  </label>
                  <input
                    id="wf-ecom-email"
                    className="w-commerce-commercecheckoutemailinput"
                    type="text"
                    name="email"
                    required
                  />
                </fieldset>
              </form>
              <form
                data-node-type="commerce-checkout-shipping-address-wrapper"
                className="w-commerce-commercecheckoutshippingaddresswrapper"
              >
                <div className="w-commerce-commercecheckoutblockheader block-header">
                  <h2 className="checkout-h2">Shipping Address</h2>
                  <div>* Required</div>
                </div>
                <fieldset className="w-commerce-commercecheckoutblockcontent">
                  <label
                    htmlFor="wf-ecom-shipping-name"
                    className="w-commerce-commercecheckoutlabel"
                  >
                    Full Name *
                  </label>
                  <input
                    id="wf-ecom-shipping-name"
                    className="w-commerce-commercecheckoutshippingfullname"
                    name="name"
                    type="text"
                    required
                  />
                  <label
                    htmlFor="wf-ecom-shipping-address"
                    className="w-commerce-commercecheckoutlabel"
                  >
                    Street Address *
                  </label>
                  <input
                    id="wf-ecom-shipping-address"
                    className="w-commerce-commercecheckoutshippingstreetaddress"
                    name="address_line1"
                    type="text"
                    required
                  />
                  <input
                    aria-label="Shipping address optional"
                    className="w-commerce-commercecheckoutshippingstreetaddressoptional"
                    name="address_line2"
                    type="text"
                  />
                  <div className="w-commerce-commercecheckoutrow">
                    <div className="w-commerce-commercecheckoutcolumn">
                      <label
                        htmlFor="wf-ecom-shipping-city"
                        className="w-commerce-commercecheckoutlabel"
                      >
                        City *
                      </label>
                      <input
                        id="wf-ecom-shipping-city"
                        className="w-commerce-commercecheckoutshippingcity"
                        name="address_city"
                        type="text"
                        required
                      />
                    </div>
                    <div className="w-commerce-commercecheckoutcolumn">
                      <label
                        htmlFor="wf-ecom-shipping-state"
                        className="w-commerce-commercecheckoutlabel"
                      >
                        State/Province
                      </label>
                      <input
                        id="wf-ecom-shipping-state"
                        className="w-commerce-commercecheckoutshippingstateprovince"
                        name="address_state"
                        type="text"
                      />
                    </div>
                    <div className="w-commerce-commercecheckoutcolumn">
                      <label
                        htmlFor="wf-ecom-shipping-zip"
                        className="w-commerce-commercecheckoutlabel"
                      >
                        Zip/Postal Code *
                      </label>
                      <input
                        id="wf-ecom-shipping-zip"
                        data-node-type="commerce-checkout-shipping-zip-field"
                        className="w-commerce-commercecheckoutshippingzippostalcode"
                        name="address_zip"
                        type="text"
                        required
                      />
                    </div>
                  </div>
                  <label
                    htmlFor="wf-ecom-shipping-country"
                    className="w-commerce-commercecheckoutlabel"
                  >
                    Country *
                  </label>
                  <select
                    id="wf-ecom-shipping-country"
                    className="w-commerce-commercecheckoutshippingcountryselector"
                    name="address_country"
                  >
                    <CountryOptions />
                  </select>
                </fieldset>
              </form>
              <form
                data-node-type="commerce-checkout-shipping-methods-wrapper"
                className="w-commerce-commercecheckoutshippingmethodswrapper"
              >
                <div className="w-commerce-commercecheckoutblockheader block-header">
                  <h2 className="checkout-h2">Shipping Method</h2>
                </div>
                <fieldset>
                  <div
                    data-node-type="commerce-checkout-shipping-methods-list"
                    className="w-commerce-commercecheckoutshippingmethodslist"
                    data-wf-collection="database.commerceOrder.availableShippingMethods"
                    data-wf-template-id="wf-template-695ad45111e774c598e0d62b000000000042"
                  >
                    <label className="w-commerce-commercecheckoutshippingmethoditem">
                      <input
                        required
                        type="radio"
                        name="shipping-method-choice"
                      />
                      <div className="w-commerce-commercecheckoutshippingmethoddescriptionblock">
                        <div className="w-commerce-commerceboldtextblock" />
                        <div />
                      </div>
                      <div />
                    </label>
                  </div>
                  <div
                    data-node-type="commerce-checkout-shipping-methods-empty-state"
                    className="w-commerce-commercecheckoutshippingmethodsemptystate u-hidden"
                  >
                    <div>
                      No shipping methods are available for the address given.
                    </div>
                  </div>
                </fieldset>
              </form>
              <div className="w-commerce-commercecheckoutpaymentinfowrapper">
                <div className="w-commerce-commercecheckoutblockheader block-header">
                  <h2 className="checkout-h2">Payment Info</h2>
                  <div>* Required</div>
                </div>
                <fieldset className="w-commerce-commercecheckoutblockcontent">
                  <label htmlFor="" className="w-commerce-commercecheckoutlabel">
                    Card Number *
                  </label>
                  <div
                    data-wf-stripe-element-type="cardNumber"
                    data-wf-style-map="{}"
                    className="w-commerce-commercecheckoutcardnumber u-relative"
                  >
                    <div />
                    <div className="u-abs-fill-0" />
                  </div>
                  <div className="w-commerce-commercecheckoutrow">
                    <div className="w-commerce-commercecheckoutcolumn">
                      <label
                        htmlFor=""
                        className="w-commerce-commercecheckoutlabel"
                      >
                        Expiration Date *
                      </label>
                      <div
                        data-wf-stripe-element-type="cardExpiry"
                        data-wf-style-map="{}"
                        className="w-commerce-commercecheckoutcardexpirationdate u-relative"
                      >
                        <div />
                        <div className="u-abs-fill-0" />
                      </div>
                    </div>
                    <div className="w-commerce-commercecheckoutcolumn">
                      <label
                        htmlFor=""
                        className="w-commerce-commercecheckoutlabel"
                      >
                        Security Code *
                      </label>
                      <div
                        data-wf-stripe-element-type="cardCvc"
                        data-wf-style-map="{}"
                        className="w-commerce-commercecheckoutcardsecuritycode u-relative"
                      >
                        <div />
                        <div className="u-abs-fill-0" />
                      </div>
                    </div>
                  </div>
                  <div className="w-commerce-commercecheckoutbillingaddresstogglewrapper">
                    <input
                      id="billing-address-toggle"
                      data-node-type="commerce-checkout-billing-address-toggle-checkbox"
                      className="w-commerce-commercecheckoutbillingaddresstogglecheckbox"
                      type="checkbox"
                      defaultChecked
                    />
                    <label
                      htmlFor="billing-address-toggle"
                      className="w-commerce-commercecheckoutbillingaddresstogglelabel"
                    >
                      Billing address same as shipping
                    </label>
                  </div>
                </fieldset>
              </div>
              <form
                data-node-type="commerce-checkout-billing-address-wrapper"
                className="w-commerce-commercecheckoutbillingaddresswrapper u-hidden"
              >
                <div className="w-commerce-commercecheckoutblockheader block-header">
                  <h2 className="checkout-h2">Billing Address</h2>
                  <div>* Required</div>
                </div>
                <fieldset className="w-commerce-commercecheckoutblockcontent">
                  <label
                    htmlFor="wf-ecom-billing-name"
                    className="w-commerce-commercecheckoutlabel"
                  >
                    Full Name *
                  </label>
                  <input
                    id="wf-ecom-billing-name"
                    className="w-commerce-commercecheckoutbillingfullname"
                    name="name"
                    type="text"
                    required
                  />
                  <label
                    htmlFor="wf-ecom-billing-address"
                    className="w-commerce-commercecheckoutlabel"
                  >
                    Street Address *
                  </label>
                  <input
                    id="wf-ecom-billing-address"
                    className="w-commerce-commercecheckoutbillingstreetaddress"
                    name="address_line1"
                    required
                    type="text"
                  />
                  <input
                    aria-label="Billing address optional"
                    className="w-commerce-commercecheckoutbillingstreetaddressoptional"
                    name="address_line2"
                    type="text"
                  />
                  <div className="w-commerce-commercecheckoutrow">
                    <div className="w-commerce-commercecheckoutcolumn">
                      <label
                        htmlFor="wf-ecom-billing-city"
                        className="w-commerce-commercecheckoutlabel"
                      >
                        City *
                      </label>
                      <input
                        id="wf-ecom-billing-city"
                        className="w-commerce-commercecheckoutbillingcity"
                        name="address_city"
                        type="text"
                        required
                      />
                    </div>
                    <div className="w-commerce-commercecheckoutcolumn">
                      <label
                        htmlFor="wf-ecom-billing-state"
                        className="w-commerce-commercecheckoutlabel"
                      >
                        State/Province
                      </label>
                      <input
                        id="wf-ecom-billing-state"
                        className="w-commerce-commercecheckoutbillingstateprovince"
                        name="address_state"
                        type="text"
                      />
                    </div>
                    <div className="w-commerce-commercecheckoutcolumn">
                      <label
                        htmlFor="wf-ecom-billing-zip"
                        className="w-commerce-commercecheckoutlabel"
                      >
                        Zip/Postal Code *
                      </label>
                      <input
                        id="wf-ecom-billing-zip"
                        data-node-type="commerce-checkout-billing-zip-field"
                        className="w-commerce-commercecheckoutbillingzippostalcode"
                        name="address_zip"
                        type="text"
                        required
                      />
                    </div>
                  </div>
                  <label
                    htmlFor="wf-ecom-billing-country"
                    className="w-commerce-commercecheckoutlabel"
                  >
                    Country *
                  </label>
                  <select
                    id="wf-ecom-billing-country"
                    className="w-commerce-commercecheckoutbillingcountryselector"
                    name="address_country"
                    defaultValue="US"
                  >
                    <CountryOptions />
                  </select>
                </fieldset>
              </form>
              <div className="w-commerce-commercecheckoutorderitemswrapper">
                <div className="w-commerce-commercecheckoutsummaryblockheader block-header">
                  <h2 className="checkout-h2">Items in Order</h2>
                </div>
                <fieldset className="w-commerce-commercecheckoutblockcontent">
                  <div
                    role="list"
                    className="w-commerce-commercecheckoutorderitemslist"
                    data-wf-collection="database.commerceOrder.userItems"
                    data-wf-template-id="wf-template-695ad45111e774c598e0d62b000000000086"
                  />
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
                    <div />
                  </div>
                  <div
                    className="w-commerce-commercecheckoutordersummaryextraitemslist"
                    data-wf-collection="database.commerceOrder.extraItems"
                    data-wf-template-id="wf-template-695ad45111e774c598e0d62b0000000000a0"
                  >
                    <div className="w-commerce-commercecheckoutordersummaryextraitemslistitem">
                      <div />
                      <div />
                    </div>
                  </div>
                  <div className="w-commerce-commercecheckoutsummarylineitem">
                    <div>Total</div>
                    <div className="w-commerce-commercecheckoutsummarytotal" />
                  </div>
                </fieldset>
              </div>
              <a
                href="#"
                value="Place Order"
                data-node-type="commerce-checkout-place-order-button"
                className="w-commerce-commercecheckoutplaceorderbutton checkout-button"
                data-loading-text="Placing Order..."
              >
                Place Order
              </a>
              <div
                data-node-type="commerce-checkout-error-state"
                className="w-commerce-commercecheckouterrorstate u-hidden"
              >
                <div
                  aria-live="polite"
                  className="w-checkout-error-msg"
                  data-w-info-error="There was an error processing your customer info. Please try again, or contact us if you continue to have problems."
                  data-w-shipping-error="Sorry. We can’t ship your order to the address provided."
                  data-w-billing-error="Your payment could not be completed with the payment information provided. Please make sure that your card and billing address information is correct, or try a different payment card, to complete this order. Contact us if you continue to have problems."
                  data-w-payment-error="There was an error processing your payment. Please try again, or contact us if you continue to have problems."
                  data-w-pricing-error="The prices of one or more items in your cart have changed. Please refresh this page and try again."
                  data-w-minimum-error="The order minimum was not met. Add more items to your cart to continue."
                  data-w-extras-error="A merchant setting has changed that impacts your cart. Please refresh and try again."
                  data-w-product-error="One or more of the products in your cart have been removed. Please refresh the page and try again."
                  data-w-invalid-discount-error="This discount is invalid."
                  data-w-expired-discount-error="This discount is no longer available."
                  data-w-usage-reached-discount-error="This discount is no longer available."
                  data-w-requirements-not-met-error="Your order does not meet the requirements for this discount."
                >
                  There was an error processing your customer info. Please try
                  again, or contact us if you continue to have problems.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
