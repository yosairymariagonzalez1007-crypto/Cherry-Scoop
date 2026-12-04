import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api, { errMsg } from '../services/api';
import Img from '../components/Img.jsx';
import { useCart } from '../context/Cart.jsx';
import { useAuth } from '../context/Auth.jsx';
import { money } from '../utils/format.js';

export default function Cart() {

 //datos del carrito y del usuario

  const { items, setQty, total, clear } = useCart();
  const { user } = useAuth();

 //datos del pedido y sus estados

  const [f, setF] = useState({
    mode: 'Recoger en tienda',
    name: user?.name || '',
    phone: '',
    address: ''
  });

  const [err, setErr] = useState('');
  const [done, setDone] = useState(null);

  //enviar y confirmar el pedido 

  const order = async (e) => {
    e.preventDefault();
    setErr('');

    try {
      const r = await api.post('/orders', {
        items: items.map(
          ({ product, name, desc, size, qty, custom }) => ({
            product,
            name,
            desc,
            size,
            qty,
            custom
          })
        ),
        delivery: f
      });

      clear();
      setDone(r.data);

    } catch (x) {
      setErr(errMsg(x));
    }
  };

  //mostrar mensaje de pedido confirmado
  if (done) {
    return (
      <section
        className="sec in"
        style={{ textAlign: 'center' }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          style={{ fontSize: '4rem' }}
        > 
        </motion.div>
        <h1>¡Pedido recibido!</h1>
        <p>
          Total: {money(done.total)} · Estado: {done.status}
        </p>

        <Link className="btn" to="/cuenta">
          Ver mis pedidos
        </Link>
      </section>
    );
  }

  if (!items.length) {
    return (
      <section className="sec in">
        <h1>Tu carrito</h1>

        <p>
          Está vacío. Agrega un helado del{' '}
          <Link to="/catalogo">catálogo</Link> o{' '}
          <Link to="/personaliza">arma el tuyo</Link>.
        </p>
      </section>
    );
  }

  return (
    <section className="sec in two">
      <div>
        <h1>Tu carrito</h1>

        {items.map((x) => (
          <div className="it" key={x.key}>

        //img de el producto
            <div className="ph-wrap">
              <Img src={x.image} alt={x.name} />
            </div>

            //nombre, descripcion y cantidad del producto
            <div>
              <b>{x.name}</b>
              <br />

              <small>{x.desc}</small>

              //botones para aumentar, disminuir o eliminar el producto del carrito
              <div className="qty">
                <button
                  aria-label="Quitar uno"
                  onClick={() => setQty(x.key, x.qty - 1)}
                >
                  −
                </button>

                {x.qty}

                <button
                  aria-label="Agregar uno"
                  onClick={() => setQty(x.key, x.qty + 1)}
                >
                  +
                </button>

                <button
                  style={{
                    width: 'auto',
                    padding: '0 10px',
                    borderRadius: 999
                  }}
                  onClick={() => setQty(x.key, 0)}
                >
                  Eliminar
                </button>
              </div>
            </div>

            //precio del producto
            <span className="price">
              {money(x.qty * x.price)}
            </span>
          </div>
        ))}

        <p className="row">
          <b>Total</b>

          <span
            className="price"
            style={{ fontSize: '1.6rem' }}
          >
            {money(total)}
          </span>
        </p>

        <Link className="btn alt" to="/catalogo">
          Continuar comprando
        </Link>
      </div>

      <div>
        <h2>Finalizar pedido</h2>

        {!user ? (
          <p>
            Para hacer tu pedido,{' '}
            <Link to="/cuenta">
              inicia sesión o crea una cuenta
            </Link>.
            Tu carrito se conserva.
          </p>
        ) : (
          <form className="f" onSubmit={order}>

            <select
              aria-label="Modalidad"
              value={f.mode}
              onChange={(e) =>
                setF({ ...f, mode: e.target.value })
              }
            >
              <option>Recoger en tienda</option>
              <option>Entrega a domicilio</option>
            </select>

            //nombre del cliente
            <input
              required
              placeholder="Nombre"
              aria-label="Nombre"
              value={f.name}
              onChange={(e) =>
                setF({ ...f, name: e.target.value })
              }
            />

            <input
              required
              type="tel"
              placeholder="Teléfono"
              aria-label="Teléfono"
              value={f.phone}
              onChange={(e) =>
                setF({ ...f, phone: e.target.value })
              }
            />

            {f.mode === 'Entrega a domicilio' && (
              <input
                required
                placeholder="Dirección de entrega"
                aria-label="Dirección"
                value={f.address}
                onChange={(e) =>
                  setF({ ...f, address: e.target.value })
                }
              />
            )}

            {err && (
              <p className="err" role="alert">
                {err}
              </p>
            )}

            <button className="btn">
              Confirmar pedido
            </button>

            <small>
              El pago en línea se integrará más adelante:
              por ahora pagas al recoger o recibir.
            </small>
          </form>
        )}
      </div>
    </section>
  );
}
