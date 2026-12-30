import { BarChart3 } from 'lucide-react';

export default function OutputImage({ src, caption = '', alt = '' }) {
  if (!src) return null;
  const isExternal = /^(https?:|data:|blob:)/i.test(src);
  const resolvedSrc = isExternal
    ? src
    : `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${src.replace(/^\//, '')}`;

  return (
    <figure className="output-image">
      <div className="output-image-header">
        <BarChart3 size={15} aria-hidden="true" />
        <span>Résultat graphique généré</span>
      </div>
      <div className="output-image-canvas">
        <img src={resolvedSrc} alt={alt || caption || 'Graphique produit par le code du chapitre'} loading="lazy" />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
