import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Img from './Img.jsx';
import { useCart } from '../context/Cart.jsx';
import { money, unit } from '../utils/format.js';


// TARJETA DE CARGA (SKELETON)

export const Skel = () => (
  <div className="card skel" aria-hidden="true">
    <div className="ph-wrap" />

    <div className="card-b">
      <i />
      <i />
      <i />
    </div>
  </div>
);

// TARJETA DE PRODUCTO

export default function ProductCard({ p, i = 0 }) {
  const { add } = useCart();

  // Etiqueta del producto
  const tag =
    p.discount > 0
      ? `-${p.discount}%`
      : p.isNew
        ? 'Nuevo sabor'
        : p.popular
          ? 'Favorito de la casa'
          : null;

  return (
    <motion.article
      className="card"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (i % 4) * 0.06 }}
    >

      {/* IMAGEN Y ETIQUETA */}

      <Link
        to={`/producto/${p._id}`}
        className="ph-wrap"
        aria-label={`Ver ${p.name}`}
      >
        <Img src={p.image} alt={p.name} />

        {tag && <span className="tag">{tag}</span>}
      </Link>

      {/* INFORMACIÓN DEL PRODUCTO */}

      <div className="card-b">
        <h3>{p.name}</h3>

        <p>{p.description}</p>

        {/* PRECIO Y DISPONIBILIDAD */}

        <div className="row">
          <span className="price">
            {money(unit(p))}

            {p.discount > 0 && (
              <s>{money(p.price)}</s>
            )}
          </span>

          {!p.available && <em>Agotado</em>}
        </div>

        {/* ACCIONES */}

        <div className="row">
          <Link
            className="btn alt sm"
            to={`/producto/${p._id}`}
          >
            Ver detalles
          </Link>

          <button
            className="btn sm"
            disabled={!p.available}
            onClick={() =>
              add({
                key: `${p._id}-`,
                product: p._id,
                name: p.name,
                desc: '',
                size: '',
                price: unit(p),
                image: p.image
              })
            }
          >
            Agregar
          </button>
        </div>
      </div>
    </motion.article>
  );
}
