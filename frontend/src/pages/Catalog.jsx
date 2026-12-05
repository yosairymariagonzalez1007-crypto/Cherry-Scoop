import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import ProductCard, { Skel } from '../components/ProductCard.jsx';
import { unit } from '../utils/format.js';
export default function Catalog({ promo }) {

  const [sp, setSp] = useSearchParams();
  const cat = sp.get('cat') || 'all';

  const [p, setP] = useState(null);
  const [c, setC] = useState([]);
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('pop');
  const [avail, setAvail] = useState(false);
  const [fail, setFail] = useState(false);

  useEffect(() => {
    api.get('/products', {
      params: promo ? { promo: 1 } : {}
    })
      .then((r) => setP(r.data))
      .catch(() => setFail(true));

    api.get('/categories')
      .then((r) => setC(r.data))
      .catch(() => {});

  }, [promo]);

  let l = (p || []).filter((x) =>
    (cat === 'all' || x.category?._id === cat) &&
    (!avail || x.available) &&
    (x.name + x.description)
      .toLowerCase()
      .includes(q.trim().toLowerCase())
  );

  l = [...l].sort((a, b) =>
    sort === 'asc'
      ? unit(a) - unit(b)
      : sort === 'desc'
        ? unit(b) - unit(a)
        : sort === 'new'
          ? (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)
          : (b.popular ? 1 : 0) - (a.popular ? 1 : 0)
  );

  return (
    <section className="sec in">
      <h1>{promo ? 'Promociones' : 'Catálogo'}</h1>

      <div
        className="bar"
        role="group"
        aria-label="Categorías"
      >
        <button
          className="chip"
          aria-pressed={cat === 'all'}
          onClick={() => setSp({})}
        >
          Todos
        </button>

        {c.map((x) => (
          <button
            key={x._id}
            className="chip"
            aria-pressed={cat === x._id}
            onClick={() => setSp({ cat: x._id })}
          >
            {x.name}
          </button>
        ))}

      </div>
   
      <div className="bar">

        <input
          type="search"
          placeholder="Buscar por nombre"
          aria-label="Buscar por nombre"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />

        <select
          aria-label="Ordenar"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="pop">Más populares</option>
          <option value="new">Novedades</option>
          <option value="asc">Precio: menor a mayor</option>
          <option value="desc">Precio: mayor a menor</option>
        </select>

        <label>
          <input
            type="checkbox"
            style={{ width: 'auto' }}
            checked={avail}
            onChange={(e) => setAvail(e.target.checked)}
          />
          Solo disponibles
        </label>

      </div>

      {fail && (
        <p className="err">
          No pudimos cargar los productos. Revisa que el servidor esté
          encendido y recarga la página.
        </p>
      )}
      <div className="grid">

        {p
          ? l.map((x, i) => (
              <ProductCard
                key={x._id}
                p={x}
                i={i}
              />
            ))
          : !fail &&
            [1, 2, 3, 4, 5, 6, 7, 8].map((k) => (
              <Skel key={k} />
            ))}

      </div>

      {p && !l.length && (
        <p>
          {promo
            ? 'No hay promociones activas por ahora.'
            : 'No encontramos ese sabor. Prueba con otra palabra o categoría.'}
        </p>
      )}

    </section>
  );
}
