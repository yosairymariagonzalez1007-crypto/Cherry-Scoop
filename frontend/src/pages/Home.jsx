import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../services/api';
import ProductCard, { Skel } from '../components/ProductCard.jsx';
import Img from '../components/Img.jsx';
const TESTI = [['Mariela', 'El sundae de cereza es justo lo que recordaba de niña.'], ['Carlos', 'Armé mi helado en el personalizador y llegó igualito.'], ['Joel', 'Los milkshakes son espesos de verdad. Vuelvo seguro.']];
export default function Home() {
  const [p, setP] = useState(null), [c, setC] = useState([]);
  useEffect(() => { api.get('/products').then((r) => setP(r.data)).catch(() => setP([])); api.get('/categories').then((r) => setC(r.data)).catch(() => {}); }, []);
  const list = (f, n) => (p ? p.filter(f).slice(0, n) : null);
  const show = (l) => (l ? l.map((x, i) => <ProductCard key={x._id} p={x} i={i} />) : [1, 2, 3, 4].map((k) => <Skel key={k} />));
  return (
    <>
      <section className="hero">
        <Img className="hero-img" src="/images/hero.jpg" alt="Helados artesanales de Cherry Scoop" />
        {['🍒', '🍨', '🍒'].map((e, i) => <motion.span key={i} className="cher" style={{ top: `${18 + i * 24}%`, right: `${8 + i * 9}%` }} animate={{ y: [0, -14, 0] }} transition={{ duration: 3 + i, repeat: Infinity }} aria-hidden="true">{e}</motion.span>)}
        <div className="in">
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>Cherry Scoop</motion.h1>
          <p className="script">A little scoop of happiness.</p>
          <p>Helados artesanales con el encanto de las heladerías de los años 50. Elige un sabor de la casa o arma el tuyo.</p>
          <p><Link className="btn" to="/catalogo">Ver todos los sabores</Link> <Link className="btn alt" style={{ color: '#F6EAD5', borderColor: '#F6EAD5' }} to="/personaliza">Personaliza tu helado</Link></p>
        </div>
      </section>
      <section className="sec in"><h2>Sabores destacados</h2><div className="grid">{show(list((x) => x.isNew || x.popular, 4))}</div></section>
      <section className="sec in"><h2>Categorías</h2><div className="cats">{c.map((x) => <Link key={x._id} to={`/catalogo?cat=${x._id}`}>{x.name}</Link>)}</div></section>
      <section className="band"><div className="sec in"><h2>Promociones</h2><div className="grid">{show(list((x) => x.discount > 0, 3))}</div><p><Link className="btn" to="/promociones">Ver todas las promociones</Link></p></div></section>
      <section className="sec in two">
        <div><h2>Hecho a mano, bola por bola</h2><p>Cada tanda se prepara en pequeñas cantidades con ingredientes frescos. Sin prisas y con una cereza encima.</p><Link className="btn alt" to="/nosotros">Conoce nuestra historia</Link></div>
        <Img src="/images/artesanal.jpg" alt="Preparación artesanal de helado" className="ph-wrap" />
      </section>
      <section className="sec in"><h2>Productos populares</h2><div className="grid">{show(list((x) => x.popular, 4))}</div></section>
      <section className="band"><div className="sec in"><h2>Lo que dicen nuestros clientes</h2><div className="grid">{TESTI.map(([n, t]) => <blockquote key={n} className="card card-b" style={{ margin: 0 }}><p>“{t}”</p><b>{n}</b></blockquote>)}</div><p style={{ fontSize: '.8rem' }}>Testimonios de ejemplo: reemplázalos por reseñas reales.</p></div></section>
      <section className="sec in promo" style={{ textAlign: 'center', borderRadius: 18 }}><h2>¿Y si armas el tuyo?</h2><p>Cono o vaso, tus sabores, tus toppings. El precio se actualiza mientras eliges.</p><Link className="btn" to="/personaliza">Personaliza tu helado</Link></section>
    </>
  );
}
