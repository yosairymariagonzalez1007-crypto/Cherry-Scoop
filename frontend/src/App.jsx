
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import Layout from './layouts/Layout.jsx';
import { useAuth } from './context/Auth.jsx';
import Home from './pages/Home.jsx';
import Catalog from './pages/Catalog.jsx';
import Product from './pages/Product.jsx';
import Customizer from './pages/Customizer.jsx';
import Info from './pages/Info.jsx';
import Cart from './pages/Cart.jsx';
import Account from './pages/Account.jsx';
import Admin from './pages/Admin.jsx';

const Page = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.25 }}
  >
    {children}
  </motion.div>
);

export default function App() {
  const loc = useLocation();
  const { user } = useAuth();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [loc.pathname]);

  return (
    <Layout>
      <AnimatePresence mode="wait">
        <Routes location={loc} key={loc.pathname}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/catalogo" element={<Page><Catalog /></Page>} />
          <Route path="/promociones" element={<Page><Catalog promo /></Page>} />
          <Route path="/producto/:id" element={<Page><Product /></Page>} />
          <Route path="/personaliza" element={<Page><Customizer /></Page>} />
          <Route path="/nosotros" element={<Page><Info about /></Page>} />
          <Route path="/contacto" element={<Page><Info /></Page>} />
          <Route path="/carrito" element={<Page><Cart /></Page>} />
          <Route path="/cuenta" element={<Page><Account /></Page>} />
          <Route
            path="/admin"
            element={
              user?.role === 'admin'
                ? <Page><Admin /></Page>
                : <Navigate to="/cuenta" />
            }
          />
          <Route
            path="*"
            element={
              <Page>
                <section className="sec in">
                  <h1>Esa página no existe</h1>
                  <p>
                    Vuelve al <a href="/">inicio</a> o mira el{' '}
                    <a href="/catalogo">catálogo</a>.
                  </p>
                </section>
              </Page>
            }
          />
        </Routes>
      </AnimatePresence>
    </Layout>
  );
}
