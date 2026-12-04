import { useState } from 'react';
export default function Img({ src, alt, className = '' }) {
  const [bad, setBad] = useState(!src);
  return bad
    ? <div className={`ph ${className}`} role="img" aria-label={alt}></div>
    : <img className={className} src={src} alt={alt} loading="lazy" onError={() => setBad(true)} />;
}
