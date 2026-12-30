import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { MDXProvider } from '@mdx-js/react';
import ModuleHeader from '../components/modules/ModuleHeader.jsx';
import ModuleQuiz from '../components/modules/ModuleQuiz.jsx';
import ModuleToc from '../components/modules/ModuleToc.jsx';
import FadeIn from '../components/ui/FadeIn.jsx';
import Button from '../components/ui/Button.jsx';
import Loader from '../components/ui/Loader.jsx';
import { getModuleBySlug, getModulesByTrack, isModuleAvailable } from '../data/modules.js';
import { mdxComponents } from '../lib/mdxComponents.jsx';

const moduleFiles = import.meta.glob('../content/*/*/index.mdx');

export default function ModulePage() {
  const { track, slug } = useParams();
  const module = getModuleBySlug(slug);
  const proseRef = useRef(null);
  const [Content, setContent] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const [sections, setSections] = useState([]);
  const trackModules = getModulesByTrack(track);
  const moduleIndex = trackModules.findIndex((item) => item.slug === slug);

  useEffect(() => {
    let active = true;
    setContent(null);
    setLoadError(false);
    if (!module || !isModuleAvailable(module)) {
      return () => { active = false; };
    }
    const load = moduleFiles[`../content/${track}/${slug}/index.mdx`];
    if (!load) {
      setLoadError(true);
      return () => { active = false; };
    }
    load()
      .then((loaded) => {
        if (active) setContent(() => loaded.default);
      })
      .catch(() => {
        if (active) setLoadError(true);
      });
    return () => { active = false; };
  }, [track, slug]);

  useEffect(() => {
    if (!Content || !proseRef.current) return;
    const headings = [...proseRef.current.querySelectorAll('h2')];
    setSections(headings.map((heading) => ({ id: heading.id, label: heading.textContent })));
  }, [Content]);

  const previous = moduleIndex > 0 ? trackModules[moduleIndex - 1] : null;
  const next = moduleIndex >= 0 ? trackModules[moduleIndex + 1] : null;

  if (!module) {
    return (
      <div className="page container">
        <FadeIn>
          <h1 className="page-title">Module introuvable</h1>
          <p className="page-description">Ce module n’existe pas ou a été déplacé.</p>
          <Button to="/parcours">Revenir aux parcours</Button>
        </FadeIn>
      </div>
    );
  }

  if (!isModuleAvailable(module)) {
    return (
      <div className="page container">
        <FadeIn>
          <ModuleHeader module={module} />
          <section className="module-unavailable" aria-label="Disponibilité du module">
            <p className="module-unavailable-label">À venir</p>
            <p>La description et les prérequis sont disponibles, mais ce cours n’est pas encore ouvert.</p>
            <Button to={`/parcours/${track}`} variant="outline">Revenir au parcours</Button>
          </section>
        </FadeIn>
      </div>
    );
  }

  return (
    <div className="page container">
      <FadeIn><ModuleHeader module={module} /></FadeIn>
      <div className="module-layout">
        <ModuleToc sections={sections} />
        <article className="prose" ref={proseRef}>
          <MDXProvider components={mdxComponents}>
            {Content ? <Content /> : loadError
              ? <p role="alert">Le contenu de ce module ne peut pas être chargé. Réessayez ultérieurement.</p>
              : <Loader label="Chargement du cours…" />}
          </MDXProvider>
        </article>
      </div>
      {Content && <ModuleQuiz module={module} />}
      <nav className="module-pagination" aria-label="Navigation entre les modules">
        {previous
          ? <Button to={`/parcours/${track}/${previous.slug}`} className="pagination-btn"><span className="pagination-label">Chapitre précédent</span><span className="pagination-title">{previous.title}</span></Button>
          : <span />}
        {next && isModuleAvailable(next)
          ? <Button to={`/parcours/${track}/${next.slug}`} className="pagination-btn next"><span className="pagination-label">Chapitre suivant</span><span className="pagination-title">{next.title}</span></Button>
          : next
            ? <button className="button button-outline pagination-btn next" type="button" disabled><span className="pagination-label">À venir</span><span className="pagination-title">Ce chapitre n’est pas encore accessible</span></button>
          : <Button to={`/parcours/${track}`} className="pagination-btn next"><span className="pagination-label">Parcours terminé</span><span className="pagination-title">Revenir au parcours</span></Button>}
      </nav>
    </div>
  );
}
