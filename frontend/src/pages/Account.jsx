import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { errMsg } from '../services/api';
import { useAuth } from '../context/Auth.jsx';
import { money } from '../utils/format.js';


export default function Account() {
  const { user, login, register, logout } = useAuth();
  const [reg, setReg] = useState(false);
  const [f, setF] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [err, setErr] = useState('');
  const [orders, setOrders] = useState([]);

  //cargar pedidos del usuario
  useEffect(() => {
    if (user) {
      api.get('/orders/mine')
        .then((r) => setOrders(r.data))
        .catch(() => {});
    }
  }, [user]);

//inicio de secion o registro
  const go = async (e) => {
    e.preventDefault();
    setErr('');

    try {
      await (reg ? register(f) : login(f));
    } catch (x) {
      setErr(errMsg(x));
    }
  };

  //informacion y pedidos del usuario
  if (user) {
    return (
      <section className="sec in">
        <h1>Hola, {user.name.split(' ')[0]}</h1>

        <p>{user.email}</p>

        <p>
          {user.role === 'admin' && (
            <Link className="btn" to="/admin">
              Panel administrativo
            </Link>
          )}

          <button className="btn alt" onClick={logout}>
            Cerrar sesión
          </button>
        </p>

        //historial de pedidos 
        <h2>Mis pedidos</h2>
        {!orders.length ? (
          <p>
            Aún no tienes pedidos. Empieza por el{' '}
            <Link to="/catalogo">catálogo</Link>.
          </p>
        ) : (
          orders.map((o) => (
            <div
              className="card card-b"
              key={o._id}
              style={{ marginBottom: 12 }}
            >
              <div className="row">
                <b>
                  {new Date(o.createdAt).toLocaleDateString('es-DO')}
                </b>

                <span
                  className="tag"
                  style={{ position: 'static' }}
                >
                  {o.status}
                </span>

                <span className="price">
                  {money(o.total)}
                </span>
              </div>

              <small>
                {o.items.map((i) =>
                  `${i.qty}× ${i.name}${i.desc ? ` (${i.desc})` : ''}`
                ).join(' · ')}
              </small>
            </div>
          ))
        )}

      </section>
    );
  }

  //formulario de inicio de sesion o registro
  return (
    <section className="sec in">

      <h1>{reg ? 'Crear cuenta' : 'Iniciar sesión'}</h1>

      <form className="f" onSubmit={go}>

        {/* CAMPO NOMBRE */}

        {reg && (
          <input
            required
            placeholder="Nombre"
            aria-label="Nombre"
            value={f.name}
            onChange={(e) =>
              setF({ ...f, name: e.target.value })
            }
          />
        )}

        <input
          required
          type="email"
          placeholder="Correo"
          aria-label="Correo"
          value={f.email}
          onChange={(e) =>
            setF({ ...f, email: e.target.value })
          }
        />

        <input
          required
          type="password"
          minLength={8}
          placeholder="Contraseña (mínimo 8 caracteres)"
          aria-label="Contraseña"
          value={f.password}
          onChange={(e) =>
            setF({ ...f, password: e.target.value })
          }
        />

        {err && (
          <p className="err" role="alert">
            {err}
          </p>
        )}

        //boton principal de enviar formulario
        <button className="btn">  
          {reg ? 'Crear cuenta' : 'Entrar'}
        </button>

        // boton para pasar de iniciar sesion a crear cuenta
        <button
          type="button"
          className="chip"
          onClick={() => {
            setReg(!reg);
            setErr('');
          }}
        >
          {reg
            ? 'Ya tengo cuenta'
            : 'Quiero crear una cuenta'}
        </button>

      </form>
    </section>
  );
}
