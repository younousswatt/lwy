export default function Loader({ label = 'Chargement du contenu…', fullScreen = false }) {
  return (
    <div className={`loader-wrap${fullScreen ? ' loader-fullscreen' : ''}`} role="status" aria-live="polite">
      <div className="loader" aria-hidden="true" />
      {label && <p className="loader-text">{label}</p>}
    </div>
  );
}
