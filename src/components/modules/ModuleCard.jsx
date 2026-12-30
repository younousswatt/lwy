import { Link } from 'react-router-dom';
import { isModuleAvailable, sectionLabel } from '../../data/modules.js';
import { getModuleLanguageIcon } from '../../lib/moduleLanguageIcon.js';

export default function ModuleCard({ module, trackSlug, showLivrable = false }) {
  const available = isModuleAvailable(module);
  const languageIcon = getModuleLanguageIcon(module);
  const content = (
    <>
      <div className="module-card-top">
        <img
          className="module-language-image"
          src={`${import.meta.env.BASE_URL}languages/${languageIcon}.svg`}
          alt=""
          aria-hidden="true"
          loading="lazy"
        />
        {!available && <span className="module-card-status">À venir</span>}
      </div>
      <h3>{module.title}</h3>
      <p className="module-card-description">{module.description}</p>
      <div className="module-card-details">
        <span>{module.duration}</span>
        <span>{module.level}</span>
        <span>{sectionLabel(module.section)}</span>
      </div>
      {showLivrable && (
        <p className="module-deliverable"><span>Livrable</span>{module.livrable}</p>
      )}
      <span className="module-card-action">
        {available ? 'Ouvrir le module' : 'Contenu en préparation'}
      </span>
    </>
  );

  if (!available) {
    return <article className="module-card module-card-unavailable" aria-disabled="true">{content}</article>;
  }

  return <Link className="module-card module-card-linkable" to={`/parcours/${trackSlug}/${module.slug}`}>{content}</Link>;
}
