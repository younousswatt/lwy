import { Link } from 'react-router-dom';
import Logo from '../brand/Logo.jsx';
import SocialTooltip from '../ui/SocialTooltip.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand" to="/" aria-label="LWY, accueil">
              <Logo className="brand-mark" />
              <span className="brand-name">LWY</span>
            </Link>
            <p>Des parcours structurés pour apprendre à programmer et construire des projets concrets.</p>
            <div className="footer-social-block">
              <p className="footer-social-label">Retrouver Younouss</p>
              <SocialTooltip />
            </div>
          </div>
          <div className="footer-col">
            <h3>Explorer</h3>
            <ul className="footer-links">
              <li><Link to="/parcours">Tous les parcours</Link></li>
              <li><Link to="/ressources">Ressources</Link></li>
              <li><Link to="/a-propos">À propos</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Contact</h3>
            <ul className="footer-links">
              <li><a href="mailto:wattyounouss6@gmail.com">Écrire un courriel</a></li>
              <li><a href="https://wa.me/221777323219" target="_blank" rel="noopener noreferrer">Contacter sur WhatsApp</a></li>
              <li><a href="https://younousswatt.netlify.app" target="_blank" rel="noopener noreferrer">Portfolio</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>LWY, Learn With Yunus</span>
          <span>Formation en programmation, IA et Big Data</span>
        </div>
      </div>
    </footer>
  );
}
