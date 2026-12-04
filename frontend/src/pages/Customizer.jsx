import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/Cart.jsx';
import { money, SIZE, PRES } from '../utils/format.js';

// Opciones de presentación y tamaño del helado y sabores disponibles 
const FL = [
  ['Vainilla', '#F3DFA8'],
  ['Fresa y cereza', '#E58C9A'],
  ['Chocolate', '#6b4333'],
  ['Menta chip', '#A9D9B5'],
  ['Mango', '#F2B84B'],
  ['Galleta y crema', '#E5D3B8']
];

// Toppings y salsas disponibles
const TP = [
  'Chispas de colores',
  'Nueces',
  'Cerezas extra',
  'Galleta triturada',
  'Malvaviscos'
];

const SA = ['Fudge', 'Caramelo', 'Cereza'];

// Página del personalizador de helados
export default function Customizer() {
  const { add } = useCart();

// Estados del helado personalizado y mensaje de error
  const [o, setO] = useState({
    pres: 0,
    size: 1,
    extra: 0,
    fl: [],
    tp: [],
    sa: []
  });

  const [msg, setMsg] = useState('');

// Calcular el precio del helado personalizado
  const price =
    SIZE[o.size][1] +
    PRES[o.pres][1] +
    o.extra * 60 +
    o.tp.length * 30 +
    o.sa.length * 25;

// Función para actualizar el estado del helado personalizado
  const pick = (k, v) =>
    setO((s) => ({
      ...s,
      [k]: v,
      ...(k === 'extra' ? { fl: s.fl.slice(-(v + 1)) } : {})
    }));

// Función para agregar o quitar elementos de un array en el estado del helado personalizado
  const tog = (k, v, max) =>
    setO((s) => {
      let a = s[k].includes(v)
        ? s[k].filter((x) => x !== v)
        : [...s[k], v];

      if (max && a.length > max) {
        a = a.slice(-max);
      }

      return { ...s, [k]: a };
    });

  // generar la descripción del helado personalizado
  const names = o.fl.map((i) => FL[i][0]);
  const desc =
    `${PRES[o.pres][0]} ${SIZE[o.size][0].toLowerCase()}, ${o.extra + 1} ${o.extra ? 'bolas' : 'bola'}: ${names.join(', ')}` +
    (o.tp.length
      ? ` · ${o.tp.map((i) => TP[i]).join(', ')}`
      : '') +
    (o.sa.length
      ? ` · salsa de ${o.sa.map((i) => SA[i].toLowerCase()).join(' y ')}`
      : '');

  // Componentes para mostrar las opciones del personalizador
  const Group = ({ t, children }) => (
    <div className="ctrl">
      <b>{t}</b>
      <div className="opts">{children}</div>
    </div>
  );

  const Chip = ({ on, f, children }) => (
    <button
      className="chip"
      aria-pressed={on}
      onClick={f}
    >
      {children}
    </button>
  );

// Función para agregar el helado personalizado al carrito
  const submit = () => {
    if (!o.fl.length) {
      return setMsg('Elige al menos un sabor para continuar.');
    }
    setMsg('');

    add({
      key: `c-${JSON.stringify(o)}`,
      name: 'Helado personalizado',
      desc,
      price,
      custom: {
        size: o.size,
        pres: o.pres,
        extra: o.extra,
        toppings: o.tp.map((i) => TP[i]),
        sauces: o.sa.map((i) => SA[i])
      }
    });
  };
 // Renderizar la página del personalizador de helados
  return (
    <section className="sec in">
      <h1>Personaliza tu helado</h1>
      <div className="two">
        <div>
          <Group t="Presentación">
            {PRES.map(([n], i) => (
              <Chip
                key={n}
                on={o.pres === i}
                f={() => pick('pres', i)}
              >
                {n}
              </Chip>
            ))}
          </Group>
          <Group t="Tamaño">
            {SIZE.map(([n], i) => (
              <Chip
                key={n}
                on={o.size === i}
                f={() => pick('size', i)}
              >
                {n}
              </Chip>
            ))}
          </Group>
          <Group t="Cantidad de bolas">
            {[1, 2, 3].map((n, i) => (
              <Chip
                key={n}
                on={o.extra === i}
                f={() => pick('extra', i)}
              >
                {n}
              </Chip>
            ))}
          </Group>
          <Group t={`Sabores (hasta ${o.extra + 1})`}>
            {FL.map(([n], i) => (
              <Chip
                key={n}
                on={o.fl.includes(i)}
                f={() => tog('fl', i, o.extra + 1)}
              >
                {n}
              </Chip>
            ))}
          </Group>
          <Group t="Toppings (+RD$ 30 c/u)">
            {TP.map((n, i) => (
              <Chip
                key={n}
                on={o.tp.includes(i)}
                f={() => tog('tp', i)}
              >
                {n}
              </Chip>
            ))}
          </Group>
          <Group t="Salsas (+RD$ 25 c/u)">
            {SA.map((n, i) => (
              <Chip
                key={n}
                on={o.sa.includes(i)}
                f={() => tog('sa', i)}
              >
                {n}
              </Chip>
            ))}
          </Group>
        </div>

// Vista previa del helado personalizado y resumen de la selección
        <div className="sum">

          // Vista previa del helado personalizado
          <div className="cone" aria-hidden="true">
            <u />

            {(o.fl.length ? o.fl : [null]).map((f, i, a) => (
              <i
                key={i}
                style={{
                  bottom: 70 + (a.length - 1 - i) * 34,
                  background: f === null ? '#F6EAD5' : FL[f][1]
                }}
              />
            ))}
          </div>

          // Resumen de la selección del helado personalizado
          <p>
            {o.fl.length
              ? desc
              : 'Elige tus sabores para ver el resumen.'}
          </p>
          <p className="price" style={{ fontSize: '2rem' }}>
            {money(price)}
          </p>

// Mostrar mensaje de error si no se selecciona ningún sabor
          {msg && (
            <p className="err" role="alert">
              {msg}
            </p>
          )}

          // Botones para agregar el helado personalizado al carrito o ir al carrito
          <button className="btn" onClick={submit}>
            Agregar al carrito
          </button>

          <Link className="btn alt" to="/carrito">
            Ir al carrito
          </Link>

        </div>
      </div>
    </section>
  );
}
