
import { useEffect, useState } from 'react';
import api, { errMsg } from '../services/api';
import { money } from '../utils/format.js';

const STATUS = [
  'Pendiente',
  'Confirmado',
  'En preparación',
  'Listo para recoger',
  'En camino',
  'Entregado',
  'Cancelado'
];

const EMPTY = {
  name: '',
  description: '',
  price: '',
  discount: 0,
  image: '',
  category: ''
};

export default function Admin() {
  const [tab, setTab] = useState('products');

  const [d, setD] = useState({
    products: [],
    orders: [],
    users: [],
    categories: []
  });

  const [f, setF] = useState(EMPTY);
  const [cn, setCn] = useState('');
  const [msg, setMsg] = useState('');

  const load = () => {
    ['products', 'orders', 'users', 'categories'].forEach((k) => {
      api.get(`/${k}`)
        .then((r) => {
          setD((s) => ({
            ...s,
            [k]: r.data
          }));
        })
        .catch(() => {});
    });
  };

  useEffect(load, []);

  const run = async (fn, ok) => {
    try {
      await fn();
      setMsg(ok);
      load();
    } catch (e) {
      setMsg(errMsg(e));
    }
  };

  const pending = d.orders.filter(
    (o) => o.status === 'Pendiente'
  ).length;

  const changeProduct = (key, value) => {
    setF((prev) => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <section className="sec in">

      <h1>Panel administrativo</h1>

      <p>
        <b>{d.products.length}</b> productos ·
        <b>{d.users.length}</b> usuarios ·
        <b>{d.orders.length}</b> pedidos ·
        <b>{pending}</b> pendientes
      </p>

      <div className="bar" role="group">
        {[
          ['products', 'Productos'],
          ['categories', 'Categorías'],
          ['orders', 'Pedidos'],
          ['users', 'Usuarios']
        ].map(([k, t]) => (
          <button
            key={k}
            className="chip"
            aria-pressed={tab === k}
            onClick={() => {
              setTab(k);
              setMsg('');
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {msg && (
        <p role="status" className="ok">
          {msg}
        </p>
      )}

      {tab === 'products' && (
        <>

          <form
            className="f"
            style={{ maxWidth: 640, marginBottom: 24 }}
            onSubmit={(e) => {
              e.preventDefault();

              run(
                () => api.post('/products', {
                  ...f,
                  price: +f.price,
                  discount: +f.discount
                }).then(() => setF(EMPTY)),
                'Producto creado'
              );
            }}
          >

            <input
              required
              placeholder="Nombre"
              aria-label="Nombre"
              value={f.name}
              onChange={(e) => changeProduct('name', e.target.value)}
            />

            <input
              placeholder="Descripción"
              aria-label="Descripción"
              value={f.description}
              onChange={(e) => changeProduct('description', e.target.value)}
            />

            <input
              required
              type="number"
              min="0"
              placeholder="Precio"
              aria-label="Precio"
              value={f.price}
              onChange={(e) => changeProduct('price', e.target.value)}
            />

            <input
              type="number"
              min="0"
              max="90"
              placeholder="Descuento %"
              aria-label="Descuento"
              value={f.discount}
              onChange={(e) => changeProduct('discount', e.target.value)}
            />

            <input
              placeholder="Ruta de la imagen, ej. /images/mi-sabor.jpg"
              aria-label="Imagen"
              value={f.image}
              onChange={(e) => changeProduct('image', e.target.value)}
            />

            <select
              required
              aria-label="Categoría"
              value={f.category}
              onChange={(e) => changeProduct('category', e.target.value)}
            >
              <option value="">Categoría…</option>

              {d.categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>

            <button className="btn">
              Crear producto
            </button>

          </form>

          <div className="scroll">
            <table>
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Precio</th>
                  <th>Disponible</th>
                  <th />
                </tr>
              </thead>

              <tbody>
                {d.products.map((p) => (
                  <tr key={p._id}>

                    <td>{p.name}</td>

                    <td>
                      {money(p.price)}
                      {p.discount > 0 && ` (-${p.discount}%)`}
                    </td>

                    <td>
                      <input
                        type="checkbox"
                        style={{ width: 'auto' }}
                        aria-label={`Disponible: ${p.name}`}
                        checked={p.available}
                        onChange={(e) => run(
                          () => api.put(`/products/${p._id}`, {
                            available: e.target.checked
                          }),
                          'Disponibilidad actualizada'
                        )}
                      />
                    </td>

                    <td>
                      <button
                        className="chip"
                        onClick={() =>
                          window.confirm(`¿Eliminar ${p.name}?`) &&
                          run(
                            () => api.delete(`/products/${p._id}`),
                            'Producto eliminado'
                          )
                        }
                      >
                        Eliminar
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </>
      )}

      {tab === 'categories' && (
        <>

          <form
            className="f"
            style={{ marginBottom: 24 }}
            onSubmit={(e) => {
              e.preventDefault();

              run(
                () => api.post('/categories', {
                  name: cn
                }).then(() => setCn('')),
                'Categoría creada'
              );
            }}
          >

            <input
              required
              placeholder="Nombre de la categoría"
              aria-label="Nombre de la categoría"
              value={cn}
              onChange={(e) => setCn(e.target.value)}
            />

            <button className="btn">
              Crear categoría
            </button>

          </form>

          <table>
            <tbody>
              {d.categories.map((c) => (
                <tr key={c._id}>

                  <td>{c.name}</td>

                  <td>
                    <button
                      className="chip"
                      onClick={() =>
                        window.confirm(`¿Eliminar ${c.name}?`) &&
                        run(
                          () => api.delete(`/categories/${c._id}`),
                          'Categoría eliminada'
                        )
                      }
                    >
                      Eliminar
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>

        </>
      )}

      {tab === 'orders' && (
        <div className="scroll">

          <table>
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Cliente</th>
                <th>Pedido</th>
                <th>Total</th>
                <th>Estado</th>
              </tr>
            </thead>

            <tbody>
              {d.orders.map((o) => (
                <tr key={o._id}>

                  <td>
                    {new Date(o.createdAt).toLocaleDateString('es-DO')}
                  </td>

                  <td>
                    {o.delivery?.name}
                    <br />
                    <small>
                      {o.delivery?.phone} · {o.delivery?.mode}
                      {o.delivery?.address
                        ? ` · ${o.delivery.address}`
                        : ''}
                    </small>
                  </td>

                  <td>
                    {o.items.map((i) => (
                      `${i.qty}× ${i.name}`
                    )).join(', ')}
                  </td>

                  <td>{money(o.total)}</td>

                  <td>
                    <select
                      aria-label="Estado del pedido"
                      value={o.status}
                      onChange={(e) => run(
                        () => api.patch(`/orders/${o._id}/status`, {
                          status: e.target.value
                        }),
                        'Estado actualizado'
                      )}
                    >
                      {STATUS.map((s) => (
                        <option key={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>

        </div>
      )}

      {tab === 'users' && (
        <div className="scroll">

          <table>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Rol</th>
              </tr>
            </thead>

            <tbody>
              {d.users.map((u) => (
                <tr key={u._id}>

                  <td>{u.name}</td>

                  <td>{u.email}</td>

                  <td>
                    <select
                      aria-label={`Rol de ${u.name}`}
                      value={u.role}
                      onChange={(e) => run(
                        () => api.patch(`/users/${u._id}/role`, {
                          role: e.target.value
                        }),
                        'Rol actualizado'
                      )}
                    >
                      <option value="user">
                        Cliente
                      </option>

                      <option value="admin">
                        Administrador
                      </option>
                    </select>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>

        </div>
      )}

    </section>
  );
}
