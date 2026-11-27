import { useState } from 'react';
// Muestra la foto; si no existe todavía en /public/images, deja un marcador en su lugar.
export default function Img({ src, alt, className = '' }) {
  const [bad, setBad] = useState(!src);
  return bad
    ? <div className={`ph ${className}`} role="img" aria-label={alt}>🍨</div>
    : <img className={className} src={src} alt={alt} loading="lazy" onError={() => setBad(true)} />;
}
