import { useEffect, useRef, useState } from 'react';
import logo from '../assets/logo.png';
import logoWhite from '../assets/logo-blanco.png';
import cover from '../assets/portada.webp';
import { chapters, phases, references, synthesis } from './content.js';
import { Concept, Application } from './Scenes.jsx';
import { Practice } from './Practice.jsx';

const chapterLink = (chapter, phase = phases[0]) => `#${chapter.id}/${phase.id}`;
const routes = ['#inicio', ...chapters.flatMap((chapter) => phases.map((phase) => chapterLink(chapter, phase))), '#cierre'];
const currentRoute = () => (routes.includes(window.location.hash) ? window.location.hash : '#inicio');

export function Arrow({ back = false }) {
  return <span className={`arrow${back ? ' arrow-back' : ''}`} aria-hidden="true" />;
}

function Dialog({ content, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (content && !dialog.open) dialog.showModal();
    if (!content && dialog.open) dialog.close();
  }, [content]);

  return (
    <dialog ref={ref} className="dialog" onClose={onClose} aria-labelledby="dialog-title">
      {content && (
        <div className="dialog-body">
          <button className="close icon-button" aria-label="Cerrar diálogo" onClick={() => ref.current.close()}>
            <span aria-hidden="true" />
          </button>
          <h2 id="dialog-title">{content.title}</h2>
          {content.body ?? <p>{content.text}</p>}
        </div>
      )}
    </dialog>
  );
}

function Home({ heading, openDialog }) {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1 ref={heading} tabIndex={-1}>Rutinas de <span>bienestar</span></h1>
          <p className="hero-subtitle">Vínculos sensibles en educación infantil</p>
          <p className="hero-intro">Alimentar, acompañar el descanso o cambiar una prenda son oportunidades para construir confianza, favorecer la autonomía y cuidar con intención.</p>
          <a className="button button-accent" href={chapterLink(chapters[0])}>Iniciar el recorrido <Arrow /></a>
        </div>
        <figure className="hero-image">
          <img src={cover} alt="Una adulta sostiene un paño cerca del rostro de un niño sentado a la mesa." fetchPriority="high" />
          <button className="photo-note" aria-haspopup="dialog" onClick={() => openDialog({
            title: '¿Qué puede aprender un niño mientras lo cuidan?',
            text: 'Imagina que vas a limpiar el rostro de un niño después de comer. Anticipar el gesto con palabras, esperar su respuesta y ofrecerle el paño para que participe son tres decisiones pequeñas que pueden cambiar la experiencia. A lo largo del recorrido podrás distinguir qué las hace pedagógicas.',
          })}>
            <span className="hotspot" aria-hidden="true">+</span><span>Observa la escena</span>
          </button>
        </figure>
      </section>
      <section className="itinerary" aria-labelledby="route-title">
        <div className="itinerary-heading">
          <h2 id="route-title">Explora el recorrido</h2>
          <p>Sigue el orden propuesto o elige un tema para empezar.</p>
        </div>
        <ol className="chapter-index">
          {chapters.map((chapter, index) => (
            <li key={chapter.id}>
              <a href={chapterLink(chapter)}>
                <span className="index-number" aria-hidden="true">0{index + 1}</span>
                <div><h3>{chapter.title}</h3><p>{chapter.description}</p></div>
                <Arrow />
              </a>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

function Closing({ heading, openDialog }) {
  return (
    <>
      <header className="scene-heading">
        <h1 ref={heading} tabIndex={-1}>Cuidar, acompañar, confiar</h1>
        <p>Una misma rutina puede fortalecer el vínculo, preparar para lo que viene y dejar espacio para actuar. Reúne las ideas del recorrido y ponlas a prueba en una conversación con las familias.</p>
      </header>
      <div className="closing-grid">
        <section>
          <h2>Ideas para llevar al aula</h2>
          <dl className="synthesis">
            {synthesis.map(([term, description]) => (
              <div key={term}><dt>{term}</dt><dd>{description}</dd></div>
            ))}
          </dl>
        </section>
        <section className="transfer">
          <h2>¿Y si cerramos el parque?</h2>
          <p>Varias familias piden suspender el uso de las zonas verdes: a veces sus hijos regresan con tierra en la ropa o con pequeños raspones en las rodillas. Proponen quedarse en el aula trabajando con guías impresas.</p>
          <p>Antes de abrir la guía, formula mentalmente tu respuesta: ¿qué riesgo retirarías, qué oportunidad de movimiento conservarías y cómo explicarías la supervisión a las familias?</p>
          <button className="button button-accent" aria-haspopup="dialog" onClick={() => openDialog({
            title: 'Guía para contrastar tu respuesta',
            body: <ol className="dialog-list">
              <li><strong>Escucha y acuerda.</strong> Reconoce la preocupación de las familias, comunica lo sucedido y acuerda cómo informarles sobre riesgos e incidentes.</li>
              <li><strong>Distingue el reto del peligro.</strong> Conserva oportunidades de coordinación y decisión acordes con las capacidades del grupo. Retira peligros evitables, como superficies resbaladizas u objetos cortantes.</li>
              <li><strong>Explica la supervisión.</strong> Describe cómo el equipo revisará el espacio, se ubicará para ver al grupo y ajustará la ayuda durante el juego.</li>
              <li><strong>Revisa los acuerdos.</strong> Propón observar cómo participa el grupo y volver a conversar con las familias a partir de lo observado.</li>
            </ol>,
          })}>Contrastar mi respuesta <Arrow /></button>
        </section>
      </div>
    </>
  );
}

function Chapter({ chapter, phase, heading, openDialog }) {
  const chapterIndex = chapters.indexOf(chapter);
  const title = phase.id === 'aplicar' ? chapter.applicationTitle : chapter.title;
  return (
    <>
      <nav className="phase-nav" aria-label={`Recorrido de ${chapter.title}`}>
        {phases.map((item, index) => (
          <a href={chapterLink(chapter, item)} key={item.id} aria-current={item === phase ? 'step' : undefined}>
            <span aria-hidden="true">{chapterIndex + 1}.{index + 1}</span> {item.label}
          </a>
        ))}
      </nav>
      <header className="scene-heading">
        <h1 ref={heading} tabIndex={-1}>{phase.id === 'comprobar' ? 'Comprueba lo aprendido' : title}</h1>
        <p>{{
          explorar: chapter.exploration,
          aplicar: chapter.application,
          comprobar: 'Pon a prueba tus decisiones y revisa la retroalimentación. Puedes volver a intentarlo.',
        }[phase.id]}</p>
      </header>
      {phase.id === 'explorar' && <Concept chapter={chapter} openDialog={openDialog} />}
      {phase.id === 'aplicar' && <Application chapter={chapter} openDialog={openDialog} />}
      {phase.id === 'comprobar' && <Practice chapter={chapter} />}
    </>
  );
}

export default function App() {
  const [route, setRoute] = useState(currentRoute);
  const [dialog, setDialog] = useState(null);
  const heading = useRef(null);
  const main = useRef(null);
  const previousRoute = useRef(route);
  const [activeChapter, activePhase] = route.slice(1).split('/');
  const chapter = chapters.find(({ id }) => id === activeChapter);
  const phase = phases.find(({ id }) => id === activePhase);
  const home = route === '#inicio';
  const position = routes.indexOf(route);

  useEffect(() => {
    const sync = () => {
      setDialog(null);
      setRoute(currentRoute());
    };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  useEffect(() => {
    if (previousRoute.current !== route) {
      previousRoute.current = route;
      heading.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [route]);

  function showReferences() {
    setDialog({
      title: 'Referencias',
      body: <ul className="references">{references.map(({ author, title, publication, url }) => (
        <li key={url}>{author} <cite>{title}</cite> {publication} <a href={url} target="_blank" rel="noreferrer">Consultar fuente (abre otra pestaña)</a></li>
      ))}</ul>,
    });
  }

  return (
    <>
      <a href="#contenido" className="skip-link" onClick={(event) => {
        event.preventDefault();
        main.current.focus();
      }}>Saltar al contenido</a>
      <header className="site-header">
        <div className="shell masthead">
          <a className="brand" href="#inicio" aria-label="CECAR · Portada"><img src={logo} alt="" width="122" height="40" /></a>
          <nav className="global-nav" aria-label="Temas del recurso">
            <a href="#inicio" aria-current={home ? 'page' : undefined}>Inicio</a>
            {chapters.map((item) => (
              <a key={item.id} href={chapterLink(item)} aria-current={chapter === item ? 'location' : undefined}>{item.short}</a>
            ))}
            <a href="#cierre" aria-current={route === '#cierre' ? 'page' : undefined}>Cierre</a>
          </nav>
          <button className="references-button" onClick={showReferences} aria-haspopup="dialog">Referencias <span className="reference-icon" aria-hidden="true" /></button>
        </div>
      </header>
      <main ref={main} id="contenido" tabIndex={-1} className={`shell ${home ? 'home' : 'interior'}`}>
        {home && <Home heading={heading} openDialog={setDialog} />}
        {chapter && <Chapter key={route} chapter={chapter} phase={phase} heading={heading} openDialog={setDialog} />}
        {route === '#cierre' && <Closing heading={heading} openDialog={setDialog} />}
        {!home && <nav className="pager" aria-label="Páginas del recorrido">
          <a className="button button-outline" href={routes[position - 1]}><Arrow back /> Anterior</a>
          <span className="pager-count">{position + 1} de {routes.length}</span>
          <a className="button button-dark" href={routes[position + 1] ?? '#inicio'}>{position === routes.length - 1 ? 'Volver al inicio' : 'Continuar'} <Arrow /></a>
        </nav>}
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <img src={logoWhite} alt="CECAR · Corporación Universitaria del Caribe" width="116" height="35" />
          <span>Rutinas de bienestar</span>
          <button onClick={showReferences} aria-haspopup="dialog">Referencias</button>
        </div>
      </footer>
      <Dialog content={dialog} onClose={() => setDialog(null)} />
    </>
  );
}
