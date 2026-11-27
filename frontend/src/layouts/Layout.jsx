import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/Cart.jsx';
import { useAuth } from '../context/Auth.jsx';
const links = [['/', 'Inicio'], ['/catalogo', 'Catálogo'], ['/personaliza', 'Personaliza tu helado'], ['/promociones', 'Promociones'], ['/nosotros', 'Nosotros'], ['/contacto', 'Contacto']];
const cls = ({ isActive }) => (isActive ? 'on' : '');
export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const { count, note } = useCart();
  const { user } = useAuth();
  return (
    <>
      <div className="awning" aria-hidden="true" />
      <header className="hd"><div className="in">
        <Link to="/" className="logo">🍒 Cherry Scoop</Link>
        <button className="burger" aria-label="Abrir menú" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
        <nav className={open ? 'nav open' : 'nav'} onClick={() => setOpen(false)} aria-label="Principal">
          {links.map(([to, t]) => <NavLink key={to} to={to} end={to === '/'} className={cls}>{t}</NavLink>)}
          <NavLink to="/carrito" className={cls}>Carrito <motion.b key={count} className="cnt" initial={{ scale: 1.6 }} animate={{ scale: 1 }}>{count}</motion.b></NavLink>
          <NavLink to="/cuenta" className={cls}>{user ? user.name.split(' ')[0] : 'Mi cuenta'}</NavLink>
        </nav>
      </div></header>
      <main>{children}</main>
      <footer className="ft"><div className="in">
        <p className="script">Una pequeña porción de felicidad, creada con mucho amor por Yosi ♡</p>
        <p>© 2026 Cherry Scoop · Heladería artesanal</p>
        <p className="fl">{links.map(([to, t]) => <Link key={to} to={to}>{t}</Link>)}</p>
      </div></footer>
      <AnimatePresence>{note && <motion.div key={note.id} className="toast" role="status" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}>{note.text}</motion.div>}</AnimatePresence>
    </>
  );
}
