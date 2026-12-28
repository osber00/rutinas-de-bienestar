import { useEffect, useRef, useState } from 'react';
import { associations, brushingSteps, checks } from './questions.js';

function ChoicePractice({ questions }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const questionRef = useRef(null);
  const previousQuestion = useRef(index);
  const question = questions[index];
  const choice = answers[index];
  const answered = choice !== undefined;
  const correct = choice === question.correct;
  const complete = questions.every((item, itemIndex) => item.correct === answers[itemIndex]);

  useEffect(() => {
    if (previousQuestion.current === index) return;
    previousQuestion.current = index;
    questionRef.current.focus();
  }, [index]);

  return (
    <section className="exercise" aria-label="Preguntas de comprobación">
      <div className="exercise-heading">
        <span>{question.label ?? 'Verdadero o falso'}</span>
        {questions.length > 1 && <span>Pregunta {index + 1} de {questions.length}</span>}
      </div>
      <h2 id="question-title" tabIndex={-1} ref={questionRef}>{question.prompt}</h2>
      <div className={`option-list${question.options.length === 2 ? ' option-pair' : ''}`} role="group" aria-labelledby="question-title">
        {question.options.map((option, optionIndex) => (
          <button key={option} className="option" aria-pressed={choice === optionIndex}
            onClick={() => setAnswers((previous) => ({ ...previous, [index]: optionIndex }))}>
            <span className="option-letter" aria-hidden="true">{'ABCD'[optionIndex]}</span>
            {option}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {answered && <div className={`feedback ${correct ? 'correct' : 'revise'}`}>
          <strong>{correct ? 'Respuesta acertada' : 'Revisa tu decisión'}</strong>
          <p>{correct ? question.feedback : question.retry}</p>
        </div>}
        {complete && questions.length > 1 && <p className="complete">Has resuelto todas las preguntas.</p>}
      </div>
      {questions.length > 1 && (
        <div className="exercise-actions">
          <button className="button button-outline" disabled={index === 0} onClick={() => setIndex(index - 1)}>Pregunta anterior</button>
          {index < questions.length - 1 && <button className="button button-dark" disabled={!answered} onClick={() => setIndex(index + 1)}>Siguiente pregunta</button>}
        </div>
      )}
    </section>
  );
}

const shuffledDefinitions = [2, 0, 3, 1].map((index) => associations[index]);

function MatchPractice() {
  const [selected, setSelected] = useState(null);
  const [matches, setMatches] = useState({});
  const [checked, setChecked] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const ready = Object.keys(matches).length === associations.length;
  const correct = ready && associations.every(({ id }) => matches[id] === id);

  function assign(definition) {
    if (!selected) return;
    const next = Object.fromEntries(Object.entries(matches).filter(([, id]) => id !== definition.id));
    next[selected] = definition.id;
    setMatches(next);
    setChecked(false);
    setAnnouncement(`${associations.find(({ id }) => id === selected).term}: definición asignada.`);
    setSelected(null);
  }

  return (
    <section className="exercise" aria-labelledby="match-title">
      <div className="exercise-heading"><span>Asociación</span><span>{Object.keys(matches).length} de 4 pares</span></div>
      <h2 id="match-title">Relaciona los conceptos</h2>
      <p>Selecciona un concepto y luego su definición. Para cambiar una pareja, vuelve a seleccionar el concepto.</p>
      <div className="match-grid">
        <div role="group" aria-label="Conceptos">
          {associations.map(({ id, term }, index) => (
            <button key={id} className="option" aria-pressed={selected === id} onClick={() => {
              setSelected(selected === id ? null : id);
              setAnnouncement('');
            }}>
              <span className="option-letter" aria-hidden="true">{index + 1}</span><span>{term}
                {matches[id] && <small>Definición {String.fromCharCode(65 + shuffledDefinitions.findIndex((definition) => definition.id === matches[id]))}</small>}
              </span>
            </button>
          ))}
        </div>
        <div role="group" aria-label="Definiciones">
          {shuffledDefinitions.map((definition, index) => (
            <button key={definition.id} className="option" aria-disabled={!selected} onClick={() => assign(definition)}>
              <span className="option-letter">{'ABCD'[index]}</span>{definition.meaning}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">{announcement}</p>
      <div role="status">
        {checked && <div className={`feedback ${correct ? 'correct' : 'revise'}`}>
          <strong>{correct ? 'Las relaciones son correctas' : 'Revisa las relaciones'}</strong>
          <p>{correct ? 'Distinguiste el bienestar como resultado, el vínculo como relación, el horario como organización y la mediación como oportunidad para ampliar el lenguaje.' : 'Piensa qué definición describe un resultado, cuál describe lo que ocurre entre personas y cuál explica cómo se organiza el tiempo. Revisa tus pares y vuelve a comprobar.'}</p>
        </div>}
      </div>
      <div className="exercise-actions">
        <button className="button button-outline" disabled={!selected && !Object.keys(matches).length} onClick={() => {
          setSelected(null);
          setMatches({});
          setChecked(false);
          setAnnouncement('Asociaciones reiniciadas.');
        }}>Reiniciar pares</button>
        <button className="button button-dark" disabled={!ready} onClick={() => setChecked(true)}>Comprobar pares</button>
      </div>
    </section>
  );
}

const shuffledSteps = [2, 4, 0, 3, 1];

function OrderPractice() {
  const [sequence, setSequence] = useState([]);
  const [checked, setChecked] = useState(false);
  const ready = sequence.length === brushingSteps.length;
  const correct = ready && sequence.every((step, index) => step === index);

  function editSequence(next) {
    setSequence(next);
    setChecked(false);
  }

  return (
    <section className="exercise" aria-labelledby="order-title">
      <div className="exercise-heading"><span>Secuencia</span><span>{sequence.length} de 5 pasos</span></div>
      <h2 id="order-title">Ordena la rutina de cepillado</h2>
      <p>Selecciona los pasos en el orden en que los realizarías. Puedes deshacer el último paso o empezar de nuevo.</p>
      <div className="option-list">
        {shuffledSteps.map((step) => (
          <button className="option" key={step} aria-disabled={sequence.includes(step)} onClick={() => {
            if (!sequence.includes(step)) editSequence([...sequence, step]);
          }}>
            <span className="option-letter" aria-hidden="true">+</span>{brushingSteps[step]}
            {sequence.includes(step) && <small className="step-placed">Añadido</small>}
          </button>
        ))}
      </div>
      <div className="sequence-preview">
        <h3>Tu secuencia</h3>
        {sequence.length ? <ol>{sequence.map((step) => <li key={step}>{brushingSteps[step]}</li>)}</ol> : <p>Aquí aparecerán los pasos que selecciones.</p>}
      </div>
      <p className="sr-only" role="status">{sequence.length} de 5 pasos añadidos.</p>
      <div role="status">
        {checked && <div className={`feedback ${correct ? 'correct' : 'revise'}`}>
          <strong>{correct ? 'Secuencia acertada' : 'Revisa el orden'}</strong>
          <p>{correct ? 'Preparaste el entorno antes de dar la consigna, observaste durante la acción y reservaste el reconocimiento del esfuerzo para el cierre.' : 'Comprueba que el espacio y los materiales estén listos antes de dar indicaciones. La supervisión acompaña la acción y el diálogo sobre el esfuerzo va al final.'}</p>
        </div>}
      </div>
      <div className="exercise-actions">
        <button className="button button-outline" disabled={!sequence.length} onClick={() => editSequence(sequence.slice(0, -1))}>Deshacer último</button>
        <button className="button button-outline" disabled={!sequence.length} onClick={() => editSequence([])}>Reiniciar</button>
        <button className="button button-dark" disabled={!ready} onClick={() => setChecked(true)}>Comprobar orden</button>
      </div>
    </section>
  );
}

export function Practice({ chapter }) {
  return (
    <div className="practice">
      {chapter.id === 'vinculos' && <MatchPractice />}
      {chapter.id === 'autonomia' && <OrderPractice />}
      <ChoicePractice questions={checks[chapter.id]} />
    </div>
  );
}
