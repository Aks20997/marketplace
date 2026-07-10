import { Routes, Route } from 'react-router-dom'
import Home01 from './pages/Home01.jsx'
import About from './pages/About.jsx'
import Checkout from './pages/Checkout.jsx'
import PaypalCheckout from './pages/PaypalCheckout.jsx'
import OrderConfirmation from './pages/OrderConfirmation.jsx'
import ShopAll from './pages/ShopAll.jsx'
import Contact from './pages/Contact.jsx'
import Product from './pages/Product.jsx'
import Sku from './pages/Sku.jsx'
import NotFound from './pages/NotFound.jsx'
import Password from './pages/Password.jsx'

export default function App() {
  return (
    <Routes>
      {/* Home is the default route. /home-01 kept as an alias for old links. */}
      <Route path="/" element={<Home01 />} />
      <Route path="/home-01" element={<Home01 />} />
      <Route path="/about" element={<About />} />
      <Route path="/shop" element={<ShopAll />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/pack/:slug" element={<Product />} />
      <Route path="/sku" element={<Sku />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/paypal-checkout" element={<PaypalCheckout />} />
      <Route path="/order-confirmation" element={<OrderConfirmation />} />
      <Route path="/404" element={<NotFound />} />
      <Route path="/password" element={<Password />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
