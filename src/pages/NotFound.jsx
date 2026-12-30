import FadeIn from '../components/ui/FadeIn.jsx';
import Button from '../components/ui/Button.jsx';

export default function NotFound() {
  return (
    <div className="page container">
      <FadeIn>
        <h1 className="page-title">Page non trouvée</h1>
        <p className="page-description">
          La page que vous recherchez n\'existe pas ou a été déplacée.
        </p>
        <Button to="/">Revenir à l’accueil</Button>
      </FadeIn>
    </div>
  );
}
