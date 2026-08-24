import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import Cursor from './components/Cursor';
import CartDrawer from './components/CartDrawer';
import SearchOverlay from './components/SearchOverlay';
import QuickView from './components/QuickView';
import FlyLayer from './components/FlyLayer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Checkout from './pages/Checkout';
import OrderPlaced from './pages/OrderPlaced';
import TrackOrder from './pages/TrackOrder';
import Policies from './pages/Policies';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return; // in-page anchors handle themselves
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

/** reacts the logo shimmer gently to pointer position */
function useShimmerPointer() {
  useEffect(() => {
    const fn = (e: PointerEvent) => {
      document.documentElement.style.setProperty('--shimmer-x', ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
    };
    window.addEventListener('pointermove', fn, { passive: true });
    return () => window.removeEventListener('pointermove', fn);
  }, []);
}

function Shell() {
  const location = useLocation();
  useShimmerPointer();
  const hideChrome = location.pathname === '/checkout' && false; // checkout keeps chrome
  void hideChrome;

  return (
    <div className="min-h-screen">
      <ScrollManager />
      <Cursor />
      <LoadingScreen />
      <Navbar />
      <SearchOverlay />
      <QuickView />
      <CartDrawer />
      <FlyLayer />
      <div key={location.pathname} className="page-enter">
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-placed" element={<OrderPlaced />} />
          <Route path="/track" element={<TrackOrder />} />
          <Route path="/track/:orderId" element={<TrackOrder />} />
          <Route path="/policies" element={<Policies />} />
          <Route path="*" element={<Shop />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}
