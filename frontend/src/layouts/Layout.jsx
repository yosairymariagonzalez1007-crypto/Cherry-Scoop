import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/Auth.jsx';
import { useCart } from '../context/Cart.jsx';

// Enlaces principales de navegación
const links = [
  ['/', 'Inicio'],
  ['/catalogo', 'Catálogo'],
  ['/personaliza', 'Personaliza tu helado'],
  ['/promociones', 'Promociones'],
  ['/nosotros', 'Nosotros'],
  ['/contacto', 'Contacto'],
];

// Clase para identificar la ruta activa
const cls = ({ isActive }) => (isActive ? 'on' : '');

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const { user } = useAuth();

  return (
    <>
      {/* Decoración superior */}
      <div className="awning" aria-hidden="true" />

      {/* Encabezado y navegación */}
      <header className="hd">
        <div className="in">

          {/* Logo de la tienda */}
          <Link to="/" className="logo">
             Cherry Scoop
          </Link>

          {/* Botón del menú móvil */}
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

          {/* Navegación principal */}
          <nav
            id="menu-principal"
            className={open ? 'nav open' : 'nav'}
            onClick={() => setOpen(false)}
            aria-label="Principal"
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

            {/* Acceso al carrito */}
            <NavLink to="/carrito" className={cls}>
              Carrito{' '}
              <motion.b
                key={count}
                className="cnt"
                initial={{ scale: 1.6 }}
                animate={{ scale: 1 }}
              >
                {count}
              </motion.b>
            </NavLink>

            {/* Acceso a la cuenta */}
            <NavLink to="/cuenta" className={cls}>
              {user?.name?.trim()?.split(/\s+/)[0] || 'Mi cuenta'}
            </NavLink>
          </nav>
        </div>
      </header>

      {/* Contenido de cada página */}
      <main>{children}</main>

      {/* Pie de página */}
      <footer className="ft">
        <div className="in">
          <p className="script">
            Una pequeña porción de felicidad, creada con mucho amor por Yosi ♡
          </p>

          <p>© 2026 Cherry Scoop · Heladería artesanal</p>

          <p className="fl">
            {links.map(([to, text]) => (
              <Link key={to} to={to}>
                {text}
              </Link>
            ))}
          </p>
        </div>
      </footer>
    </>
  );
}
