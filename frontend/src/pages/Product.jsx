import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import Img from '../components/Img.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { useCart } from '../context/Cart.jsx';
import { money, unit } from '../utils/format.js';

export default function Product() {

  //obtener el id del producto y la funcion para agregar al carrito
  const { id } = useParams();
  const { add } = useCart();

  //datos del producto y estados de la pagina
  const [p, setP] = useState(null);
  const [rel, setRel] = useState([]);
  const [s, setS] = useState(0);
  const [fail, setFail] = useState(false);

  //cargar los detalles del producto
  useEffect(() => {
    setP(null);
    setFail(false);

    api.get(`/products/${id}`)
      .then((r) => {
        setP(r.data);

        //buscar otros productos de la misma categoria
        api.get('/products', {
          params: { category: r.data.category?._id }
        }).then((x) => {
          setRel(x.data.filter((y) => y._id !== id).slice(0, 4));
        });
      })
      .catch(() => setFail(true));
  }, [id]);

  //mostrar mensaje si no se encuentra el producto
  if (fail) return (
    <section className="sec in">
      <h1>No encontramos este producto</h1>
      <Link to="/catalogo">Volver al catálogo</Link>
    </section>
  );

  //mostrar mensaje mientras carga el producto
  if (!p) return (
    <section className="sec in">
      <p>Cargando…</p>
    </section>
  );

  //calcular el precio segun el tamaño seleccionado
  const size = p.sizes?.[s];
  const price = unit(p) + (size?.extra || 0);

  return (
    <section className="sec in">

      //enlace para volver al catalogo
      <p>
        <Link to="/catalogo">← Catálogo</Link>
      </p>

      <div className="two">
        <div className="ph-wrap" style={{ borderRadius: 18 }}>
          <Img src={p.image} alt={p.name} />
        </div>

        //informacion del producto
        <div>
          <h1>{p.name}</h1>
          <p>{p.description}</p>
          {p.ingredients?.length > 0 && (
            <p>
              <b>Ingredientes:</b> {p.ingredients.join(', ')}
            </p>
          )}

          <p>
            <b>Alérgenos:</b> {p.allergens?.length
              ? p.allergens.join(', ')
              : 'consulta en tienda'}
          </p>

          //opciones de tamaño del producto
          <div className="ctrl">
            <b>Tamaño</b>
            <div className="opts">
              {p.sizes.map((z, i) => (
                <button
                  key={z.name}
                  className="chip"
                  aria-pressed={s === i}
                  onClick={() => setS(i)}
                >
                  {z.name}
                </button>
              ))}
            </div>
          </div>

          //mostrar precio y agregar al carrito
          <p className="price" style={{ fontSize: '1.8rem' }}>
            {money(price)}
          </p>

          <button
            className="btn"
            disabled={!p.available}
            onClick={() => add({
              key: `${p._id}-${size.name}`,
              product: p._id,
              name: p.name,
              desc: size.name,
              size: size.name,
              price,
              image: p.image
            })}
          >
            {p.available ? 'Agregar al carrito' : 'Agotado'}
          </button>
        </div>
      </div>

      {/*mostrar otros productos que pueden gustarle al cliente*/}
      {rel.length > 0 && (
        <>
          <h2 style={{ marginTop: 48 }}>
            También te puede gustar
          </h2>

          <div className="grid">
            {rel.map((x, i) => (
              <ProductCard key={x._id} p={x} i={i} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
