import { useState } from 'react';
import api, { errMsg } from '../services/api';
import Img from '../components/Img.jsx';
export default function Info({ about }) {

  const [f, setF] = useState({
    name: '',
    email: '',
    text: ''
  });
  const [m, setM] = useState(null);

  //enviar mensaje de contacto
  const send = async (e) => {
    e.preventDefault();

    try {
      await api.post('/contact', f);

      setM({
        ok: 1,
        t: '¡Mensaje enviado! Te responderemos pronto.'
      });

      setF({
        name: '',
        email: '',
        text: ''
      });
    } catch (x) {
      setM({ t: errMsg(x) });
    }
  };

  //mostrar informacion sobre la empresa
  if (about) return (
    <section className="sec in two">
      <div>
        <h1>Nosotros</h1>

        <p>
          Cherry Scoop nació de una idea sencilla: servir helado como se hacía
          antes, con recetas pequeñas, ingredientes frescos y una cereza encima.
        </p>

        <p>
          Somos nostálgicos, divertidos y artesanales. Cada helado se prepara
          a mano, y cada pedido se trata como si fuera de un vecino.
        </p>

        <p
          className="script"
          style={{ fontSize: '1.6rem', color: 'var(--red)' }}
        >
          A little scoop of happiness.
        </p>
      </div>

      <Img
        src="/images/nosotros.jpg"
        alt="El equipo de Cherry Scoop"
        className="ph-wrap"
      />
    </section>
  );

  //mostrar informacion de contacto y formulario
  return (
    <section className="sec in two">
      <div>
        <h1>Contacto</h1>

        <p>
          <b>Ubicación:</b> [Escribe aquí la dirección de la tienda]
        </p>

        <p>
          <b>Horarios:</b> [Escribe aquí los horarios]
        </p>

        <p>
          <b>Teléfono:</b> [Escribe aquí el teléfono]
        </p>
      </div>

      {/*formulario para enviar mensajes*/}
      <form className="f" onSubmit={send}>
        <input
          required
          placeholder="Tu nombre"
          aria-label="Tu nombre"
          value={f.name}
          onChange={(e) => setF({ ...f, name: e.target.value })}
        />

        <input
          required
          type="email"
          placeholder="Tu correo"
          aria-label="Tu correo"
          value={f.email}
          onChange={(e) => setF({ ...f, email: e.target.value })}
        />

        <textarea
          required
          rows="5"
          placeholder="¿En qué te ayudamos?"
          aria-label="Mensaje"
          value={f.text}
          onChange={(e) => setF({ ...f, text: e.target.value })}
        />

        <button className="btn">Enviar mensaje</button>

        {m && (
          <p className={m.ok ? 'ok' : 'err'} role="status">
            {m.t}
          </p>
        )}
      </form>
    </section>
  );
}
