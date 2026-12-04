import { createContext, useContext, useEffect, useState } from 'react';
import { useToast } from './ToastContext.jsx';

const Ctx = createContext();
export const useCart = () => useContext(Ctx);

export function CartProvider({ children }) {
  const { notify } = useToast();

  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('cs-cart')) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('cs-cart', JSON.stringify(items));
    } catch (error) {
      console.error('No se pudo guardar el carrito:', error);
    }
  }, [items]);

  
  const add = (it) => {
    setItems((l) => {
      const f = l.find((x) => x.key === it.key);

      return f
        ? l.map((x) => x.key === f.key ? { ...x, qty: x.qty + 1 } : x)
        : [...l, { ...it, qty: 1 }];
    });

    notify(`¡Un antojo nuevo! ${it.name} está en tu carrito`, 'success');
  };

  const setQty = (k, q) => {
    if (q < 1) {
      setItems((l) => l.filter((x) => x.key !== k));
      notify('Producto eliminado del carrito', 'info');
      return;
    }

    setItems((l) =>
      l.map((x) => x.key === k ? { ...x, qty: q } : x)
    );
  };

  const clear = () => {
    setItems([]);
    notify('Tu carrito está vacío', 'info');
  };

  const count = items.reduce((a, x) => a + x.qty, 0);
  const total = items.reduce((a, x) => a + x.qty * x.price, 0);

  return (
    <Ctx.Provider value={{ items, add, setQty, clear, count, total }}>
      {children}
    </Ctx.Provider>
  );
}
