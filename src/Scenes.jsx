import { useState } from 'react';
import lunch from '../assets/almuerzo.webp';
import washing from '../assets/lavado.webp';

export function Concept({ chapter, openDialog }) {
  const { id, concepts } = chapter;
  if (id === 'cuidado') {
    return (
      <div className="accordion">
        {concepts.map(({ title, text }) => (
          <details key={title} name="conceptos">
            <summary>{title}<span className="expand-icon" aria-hidden="true" /></summary>
            <p>{text}</p>
          </details>
        ))}
      </div>
    );
  }

  if (id === 'vinculos') {
    return (
      <div className="concept-map" aria-label="Mapa de ideas del bienestar cotidiano">
        <div className="map-heart">Rutinas que<br />dan seguridad</div>
        {concepts.map((note, index) => (
          <button key={note.title} className={`map-node node-${index}`} aria-haspopup="dialog" onClick={() => openDialog(note)}>
            {note.title}<span className="mini-plus" aria-hidden="true">+</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="balance">
      <p className="balance-caption">Dos criterios para una misma decisión</p>
      <div className="balance-beam" aria-hidden="true"><span /></div>
      <div className="balance-pans">
        {concepts.map(({ title, entries }) => (
          <button key={title} aria-haspopup="dialog" onClick={() => openDialog({
            title,
            body: entries.map((entry) => <section key={entry.title}><h3>{entry.title}</h3><p>{entry.text}</p></section>),
          })}>{title}<span className="mini-plus" aria-hidden="true">+</span></button>
        ))}
      </div>
    </div>
  );
}

function LunchScene({ notes, openDialog }) {
  const [visited, setVisited] = useState([]);
  function readNote(note, index) {
    setVisited((previous) => previous.includes(index) ? previous : [...previous, index]);
    openDialog(note);
  }
  return (
    <div className="observation">
      <figure className="lesson-photo">
        <div className="annotated-photo">
          <img src={lunch} alt="Una adulta acompaña a un niño a la mesa. Ella sostiene un tenedor y el niño agarra otro cubierto cerca del plato." />
          {notes.map((note, index) => (
            <button key={note.title} className={`hotspot pin pin-${index}${visited.includes(index) ? ' visited' : ''}`}
              aria-label={`Nota ${index + 1}: ${note.title}${visited.includes(index) ? ' (vista)' : ''}`} aria-haspopup="dialog"
              onClick={() => readNote(note, index)}>{index + 1}</button>
          ))}
        </div>
        <figcaption>Escena familiar que ilustra la cercanía durante una comida.</figcaption>
      </figure>
      <aside className="observation-notes" aria-labelledby="notes-title">
        <h2 id="notes-title">Guía de observación</h2>
        <p>Los marcadores de la foto y esta lista abren notas sobre el caso de aula.</p>
        <ol>
          {notes.map((note, index) => (
            <li key={note.title}>
              <button aria-haspopup="dialog" onClick={() => readNote(note, index)}>
                <span>{note.title}{visited.includes(index) && <small>Vista</small>}</span>
                <span className="mini-plus" aria-hidden="true">+</span>
              </button>
            </li>
          ))}
        </ol>
      </aside>
    </div>
  );
}

function MealTabs({ notes }) {
  const [active, setActive] = useState(0);
  function moveTab(event) {
    const destinations = {
      ArrowRight: (active + 1) % notes.length,
      ArrowLeft: (active + notes.length - 1) % notes.length,
      Home: 0,
      End: notes.length - 1,
    };
    const destination = destinations[event.key];
    if (destination === undefined) return;
    event.preventDefault();
    setActive(destination);
    event.currentTarget.parentElement.children[destination].focus();
  }
  return (
    <div className="meal-tabs">
      <div className="local-tabs" role="tablist" aria-label="Mediación durante la comida">
        {notes.map(({ label }, index) => (
          <button key={label} type="button" role="tab" id={`meal-tab-${index}`} aria-controls={`meal-panel-${index}`}
            aria-selected={index === active} tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)} onKeyDown={moveTab}>{label}</button>
        ))}
      </div>
      {notes.map(({ title, text }, index) => (
        <section className="tab-panel" key={title} role="tabpanel" id={`meal-panel-${index}`} aria-labelledby={`meal-tab-${index}`} hidden={index !== active} tabIndex={0}>
          <h2>{title}</h2><p>{text}</p>
        </section>
      ))}
    </div>
  );
}

function FlipCards({ notes }) {
  const [open, setOpen] = useState([]);
  function flip(index) {
    setOpen((previous) => previous.includes(index) ? previous.filter((item) => item !== index) : [...previous, index]);
  }
  return (
    <div className="wash-layout">
      <figure className="lesson-photo">
        <img src={washing} alt="Un niño se lava las manos bajo el grifo con una persona adulta a su lado." />
        <figcaption>Fotografía ilustrativa de una rutina de higiene.</figcaption>
      </figure>
      <div className="flip-list">
        {notes.map(({ title, text }, index) => {
          const revealed = open.includes(index);
          return (
            <div className={`flip-card${revealed ? ' revealed' : ''}`} key={title}>
              <button className="flip-trigger" aria-expanded={revealed} aria-controls={`flip-${index}`} onClick={() => flip(index)}>
                <span className="index-number" aria-hidden="true">0{index + 1}</span>{title}<span className="mini-plus" aria-hidden="true">{revealed ? '−' : '+'}</span>
              </button>
              <div className="flip-text" id={`flip-${index}`} hidden={!revealed}><p>{text}</p></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Application({ chapter, openDialog }) {
  if (chapter.id === 'cuidado') return <LunchScene notes={chapter.applied} openDialog={openDialog} />;
  if (chapter.id === 'vinculos') return <MealTabs notes={chapter.applied} />;
  return <FlipCards notes={chapter.applied} />;
}
