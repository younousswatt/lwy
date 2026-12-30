import { Link } from 'react-router-dom';
import { isModuleAvailable, MODULES } from '../../data/modules.js';
import { getTrackLanguageIcon } from '../../lib/moduleLanguageIcon.js';

export default function TrackCard({ track }) {
  const trackModules = MODULES.filter((m) => m.track === track.slug);
  const availableModules = trackModules.filter(isModuleAvailable);
  const upcomingModules = trackModules.length - availableModules.length;
  const available = track.status === 'available';
  const languageIcon = getTrackLanguageIcon(track);
  const totalDuration = trackModules.reduce((acc, m) => {
    if (!isModuleAvailable(m)) return acc;
    const match = m.duration.match(/(\d+)/);
    return acc + (match ? parseInt(match[1], 10) : 0);
  }, 0);

  const content = (
    <>
      <div className="track-card-top">
        <img
          className="track-language-image"
          src={`${import.meta.env.BASE_URL}languages/${languageIcon}.svg`}
          alt=""
          aria-hidden="true"
          loading="lazy"
        />
        {!available && <span className="track-card-status">À venir</span>}
      </div>
      <h3>{track.title}</h3>
      <p className="track-card-description">{track.description}</p>
      <div className="track-card-details">
        {available ? (
          <>
            <span>{availableModules.length} {availableModules.length === 1 ? 'module disponible' : 'modules disponibles'}</span>
            {upcomingModules > 0 && <span>{upcomingModules} à venir</span>}
            {totalDuration > 0 && <span>{totalDuration} semaines indicatives</span>}
          </>
        ) : (
          <span>Parcours en préparation</span>
        )}
        <span>{track.level}</span>
      </div>
      <span className="track-card-action">
        {available ? 'Explorer le parcours' : 'Voir le parcours'}
      </span>
    </>
  );

  return <Link className="track-card track-card-linkable" to={`/parcours/${track.slug}`}>{content}</Link>;
}
