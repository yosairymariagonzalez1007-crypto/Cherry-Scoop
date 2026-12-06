
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../services/api';
import ProductCard, { Skel } from '../components/ProductCard.jsx';
import Img from '../components/Img.jsx';

const TESTI = [
  ['Mariela', 'El sundae de cereza es justo lo que recordaba de niña.'],
  ['Carlos', 'Armé mi helado en el personalizador y llegó igualito.'],
  ['Joel', 'Los milkshakes son espesos de verdad. Vuelvo seguro.'],
];

export default function Home() {
  const [products, setProducts] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.get('/products')
      .then((r) => setProducts(r.data))
      .catch(() => setProducts([]));

    api.get('/categories')
      .then((r) => setCategories(r.data))
      .catch(() => setCategories([]));
  }, []);

  const list = (filter, amount) =>
    products ? products.filter(filter).slice(0, amount) : null;

  const show = (items) => (
    <div className="grid">
      {items
        ? items.map((product, index) => (
            <ProductCard
              key={product._id}
              p={product}
              i={index}
            />
          ))
        : [1, 2, 3, 4].map((key) => <Skel key={key} />)}
    </div>
  );

  return (
    <>
      {/* PORTADA PRINCIPAL */}
      <section className="home-hero">
        <div className="hero-blob hero-blob-one" aria-hidden="true" />
        <div className="hero-blob hero-blob-two" aria-hidden="true" />

        <span className="floating-cherry cherry-one" aria-hidden="true">
          🍒
        </span>
        <span className="floating-cherry cherry-two" aria-hidden="true">
          🍒
        </span>

        <div className="in home-hero-inner">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="eyebrow">
              HECHO CON AMOR Y MUCHO SABOR
            </span>

            <h1>
              Un poquito de <em>dulzura</em> cambia todo.
            </h1>

            <p>
              Momentos especiales merecen sabores extraordinarios.
              Descubre tu nuevo helado favorito en Cherry Scoop.
            </p>

            <div className="hero-actions">
              <Link className="btn" to="/catalogo">
                Explorar sabores <span aria-hidden="true">→</span>
              </Link>

              <Link className="btn alt" to="/nosotros">
                Nuestra historia
              </Link>
            </div>

            <div className="hero-note">
              <span aria-hidden="true">🍒</span>
              Un mundo de sabores en cada scoop.
            </div>
          </motion.div>

          <motion.div
            className="hero-art"
            initial={{ opacity: 0, scale: 0.92, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.12 }}
          >
            <div className="hero-art-circle" />

            <Img
              className="hero-scoop"
              src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1100&q=90"
              alt="Helado artesanal servido en cono"
            />

            <div className="sweet-bubble">
              Sweet
              <br />
              <i>moments ♡</i>
            </div>

            <div className="love-card">
              <span aria-hidden="true">🍓</span>
              <div>
                <strong>Made with love</strong>
                <small>
                  Siempre fresco,
                  <br />
                  siempre delicioso
                </small>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <div className="promise-strip">
        <div className="in promise-inner">
          <span><b>🍓</b> Ingredientes seleccionados</span>
          <i />
          <span><b>🧁</b> Textura cremosa</span>
          <i />
          <span><b>♡</b> Hecho para disfrutar</span>
        </div>
      </div>

      {/* SABORES DESTACADOS */}
      <section className="sec in home-flavors">
        <div className="section-heading">
          <span className="eyebrow">NUESTRO PEQUEÑO PARAÍSO</span>
          <h2>
            Sabores que <em>enamoran.</em>
          </h2>
          <p>
            Encuentra esa combinación que hace tu día más dulce.
          </p>
        </div>

        {categories.length > 0 && (
          <div className="home-categories">
            <Link to="/catalogo" className="active">
              Todos
            </Link>

            {categories.slice(0, 5).map((category) => (
              <Link
                key={category._id}
                to={`/catalogo?cat=${category._id}`}
              >
                {category.name}
              </Link>
            ))}
          </div>
        )}

        {show(list((product) => product.isNew || product.popular, 4))}

        <div className="center-action">
          <Link className="btn alt" to="/catalogo">
            Ver todos los sabores <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section className="sec in home-category-section">
        <div className="section-heading">
          <span className="eyebrow">DESCUBRE TU FAVORITO</span>
          <h2>Nuestros <em>mundos de sabor.</em></h2>
          <p>Hay algo delicioso para cada antojo.</p>
        </div>

        <div className="cats">
          {categories.map((category) => (
            <Link
              key={category._id}
              to={`/catalogo?cat=${category._id}`}
            >
              {category.name}
            </Link>
          ))}
        </div>
      </section>

      {/* PROMOCIONES */}
      <section className="band home-promotions">
        <div className="sec in">
          <div className="section-heading">
            <span className="eyebrow">UN ANTOJITO EXTRA</span>
            <h2>Promociones <em>irresistibles.</em></h2>
            <p>Un poquito más de dulzura nunca está de más.</p>
          </div>

          {show(list((product) => product.discount > 0, 3))}

          <div className="center-action">
            <Link className="btn" to="/promociones">
              Ver todas las promociones →
            </Link>
          </div>
        </div>
      </section>

      {/* HISTORIA DE CHERRY SCOOP */}
      <section className="home-story">
        <div className="in story-inner">
          <div className="story-photo-wrap">
            <Img
              src="https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=900&q=85"
              alt="Helado artesanal con toppings"
            />

            <span className="story-sticker">
              Un scoop
              <br />
              de felicidad ♡
            </span>
          </div>

          <div className="story-copy">
            <span className="eyebrow">
              UN POQUITO DE MAGIA EN CADA BOLA
            </span>

            <h2>
              Pequeños momentos, <em>grandes sonrisas.</em>
            </h2>

            <p>
              Creamos helados para compartir, celebrar y convertir
              cualquier día en una ocasión especial. Cada sabor está
              preparado para regalarte un momento delicioso.
            </p>

            <Link className="btn" to="/nosotros">
              Conoce nuestra historia →
            </Link>
          </div>
        </div>
      </section>

      {/* PRODUCTOS POPULARES */}
      <section className="sec in home-popular">
        <div className="section-heading">
          <span className="eyebrow">LOS FAVORITOS DE TODOS</span>
          <h2>Un antojo <em>irresistible.</em></h2>
          <p>Los sabores que siempre sacan una sonrisa.</p>
        </div>

        {show(list((product) => product.popular, 4))}
      </section>

      {/* TESTIMONIOS */}
      <section className="band home-reviews">
        <div className="sec in">
          <div className="section-heading">
            <span className="eyebrow">PALABRAS DULCES</span>
            <h2>Lo dicen nuestros clientes ♡</h2>
          </div>

          <div className="grid">
            {TESTI.map(([name, quote]) => (
              <blockquote
                key={name}
                className="card card-b review-card"
              >
                <div
                  className="review-stars"
                  aria-label="5 de 5 estrellas"
                >
                  ★★★★★
                </div>

                <p>“{quote}”</p>
                <b>{name}</b>
              </blockquote>
            ))}
          </div>

          <p className="review-disclaimer">
            Las mejores recomendaciones vienen de quienes ya nos conocen.
          </p>
        </div>
      </section>

      {/* INVITACIÓN A PERSONALIZAR */}
      <section className="in home-cta">
        <span className="cta-cherry" aria-hidden="true">🍒</span>

        <span className="eyebrow">
          TU PRÓXIMO FAVORITO TE ESPERA
        </span>

        <h2>
          ¿Listo para algo <em>delicioso?</em>
        </h2>

        <p>
          Elige tus sabores, agrega tus toppings y crea un helado
          tan único como tú.
        </p>

        <Link className="btn" to="/personaliza">
          Crear mi helado →
        </Link>
      </section>
    </>
  );
}
