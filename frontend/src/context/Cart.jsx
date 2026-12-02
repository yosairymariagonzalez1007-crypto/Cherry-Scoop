import { createContext, useContext, useEffect, useState } from 'react';

const Ctx = createContext();
export const useCart = () => useContext(Ctx);

export function CartProvider({ children }) {

  const [items, setItems] = useState(() => { try { return JSON.parse(localStorage.getItem('cs-cart')) || []; } catch { return []; } });
  const [note, setNote] = useState(null);

  useEffect(() => { 
    try { 
      localStorage.setItem('cs-cart', JSON.stringify(items));
     } catch (error) { 
      console.error('No se pudo guardar el carrito:', error)
     } 
    }, [items]);

  const say = (text) => { const id = Date.now(); setNote({ id, text }); setTimeout(() => setNote((n) => (n && n.id === id ? null : n)), 2400); };
  const add = (it) => {
    setItems((l) => { const f = l.find((x) => x.key === it.key); 
      return f ? l.map((x) => (x === f ? { ...x, qty: x.qty + 1 } : x)) : [...l, { ...it, qty: 1 }]; });
    say(`¡Un antojo nuevo! ${it.name} está en tu carrito`);
  };

  const setQty = (k, q) => setItems((l) => (q < 1 ? l.filter((x) => x.key !== k) : l.map((x) => (x.key === k ? { ...x, qty: q } : x))));
  const count = items.reduce((a, x) => a + x.qty, 0), total = items.reduce((a, x) => a + x.qty * x.price, 0);
  return <Ctx.Provider value={{ items, add, setQty, clear: () => setItems([]), count, total, note }}>{children}</Ctx.Provider>;
}
