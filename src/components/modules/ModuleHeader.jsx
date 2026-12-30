import { getModuleBySlug, sectionLabel } from '../../data/modules.js';
import { getModuleLanguageIcon } from '../../lib/moduleLanguageIcon.js';

export default function ModuleHeader({ module }) {
  const languageIcon = getModuleLanguageIcon(module);
  const prerequisites = module.prerequisites
    .map((slug) => getModuleBySlug(slug, module.track)?.title || slug)
    .join(', ');

  return (
    <div className="module-heading">
      <div className="module-heading-title">
        <img
          className="module-language-image module-language-image-large"
          src={`${import.meta.env.BASE_URL}languages/${languageIcon}.svg`}
          alt=""
          aria-hidden="true"
        />
        <h1 className="page-title">{module.title}</h1>
      </div>
      <p className="page-description">{module.description}</p>
      <dl className="module-facts">
        <div>
          <dt>Parcours</dt>
          <dd>{sectionLabel(module.section)}</dd>
        </div>
        <div>
          <dt>Durée</dt>
          <dd>{module.duration}</dd>
        </div>
        <div>
          <dt>Niveau</dt>
          <dd>{module.level}</dd>
        </div>
        {module.prerequisites.length > 0 && (
          <div>
            <dt>Prérequis</dt>
            <dd>{prerequisites}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}
