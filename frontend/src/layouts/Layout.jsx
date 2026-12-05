import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/Auth.jsx';
import { useCart } from '../context/Cart.jsx';

const links = [
  ['/', 'Inicio'],
  ['/catalogo', 'Nuestros helados'],
  ['/personaliza', 'Personaliza'],
  ['/promociones', 'Promociones'],
  ['/nosotros', 'Nosotros'],
  ['/contacto', 'Contacto'],
];

const cls = ({ isActive }) => (isActive ? 'on' : '');

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const { user } = useAuth();

  return (
    <>
      <header className="hd">
        <div className="in header-inner">

          {/* Logo */}
          <Link
            to="/"
            className="logo"
            aria-label="Cherry Scoop, inicio"
            onClick={() => setOpen(false)}
          >
            <span className="logo-fruit" aria-hidden="true">
              🍒
            </span>
            <span>
              Cherry
              <br />
              Scoop
            </span>
          </Link>

          {/* Menú móvil */}
          <button
            className="burger"
            type="button"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="menu-principal"
            onClick={() => setOpen(!open)}
          >
            {open ? '✕' : '☰'}
          </button>

          {/* Navegación */}
          <AnimatePresence>
            <nav
              id="menu-principal"
              className={open ? 'nav open' : 'nav'}
              aria-label="Navegación principal"
              onClick={() => setOpen(false)}
            >
              {links.map(([to, text]) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={cls}
                >
                  {text}
                </NavLink>
              ))}
            </nav>
          </AnimatePresence>

          {/* Acciones */}
          <div className="header-actions">
            <NavLink to="/carrito" className="cart-link">
              ♡ Carrito (
              <motion.b
                key={count}
                initial={{ scale: 1.5 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                {count}
              </motion.b>
              )
            </NavLink>

            <NavLink to="/cuenta" className="account-link">
              {user?.name?.trim()?.split(/\s+/)[0] || 'Mi cuenta'}
            </NavLink>
          </div>
        </div>
      </header>

      {/* Contenido */}
      <main>{children}</main>

      {/* Pie de página */}
      <footer className="ft">
        <div className="in footer-inner">

          <Link to="/" className="footer-logo">
            <span aria-hidden="true">🍒</span>
            Cherry Scoop
          </Link>

          <p className="script">
            Una pequeña porción de felicidad,
            creada con mucho amor ♡
          </p>

          <div className="fl">
            {links.map(([to, text]) => (
              <Link key={to} to={to}>
                {text}
              </Link>
            ))}
          </div>

          <p>
            © 2026 Cherry Scoop · Heladería artesanal
          </p>
        </div>
      </footer>
    </>
  );
}
