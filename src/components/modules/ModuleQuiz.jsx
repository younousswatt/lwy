import { useState } from 'react';
import { MODULES } from '../../data/modules.js';

function getOptions(module, field) {
  const correct = module[field];
  const candidates = MODULES
    .filter((item) => item.track === module.track && item.slug !== module.slug)
    .map((item) => item[field])
    .filter((value, index, values) => value && value !== correct && values.indexOf(value) === index);

  const start = (module.order - 1) % Math.max(candidates.length, 1);
  const distractors = Array.from({ length: Math.min(3, candidates.length) }, (_, index) =>
    candidates[(start + index) % candidates.length]);
  const options = [correct, ...distractors].map((label, index) => ({
    id: `${field}-${index}`,
    label,
    isCorrect: index === 0,
  }));
  const offset = module.order % options.length;

  return [...options.slice(offset), ...options.slice(0, offset)];
}

export default function ModuleQuiz({ module }) {
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);
  const questions = [
    {
      id: 'subject',
      prompt: 'Quel sujet correspond à ce module ?',
      options: getOptions(module, 'title'),
    },
    {
      id: 'deliverable',
      prompt: 'Quel livrable permet de mettre en pratique ce module ?',
      options: getOptions(module, 'livrable'),
    },
  ];
  const score = questions.filter((question) =>
    question.options.find((option) => option.id === answers[question.id])?.isCorrect).length;
  const complete = questions.every((question) => answers[question.id]);

  function updateAnswer(questionId, optionId) {
    setAnswers((current) => ({ ...current, [questionId]: optionId }));
    setChecked(false);
  }

  function submitQuiz(event) {
    event.preventDefault();
    if (complete) setChecked(true);
  }

  return (
    <section className="module-quiz" aria-labelledby="module-quiz-title">
      <div className="module-quiz-heading">
        <p className="module-quiz-kicker">Pour terminer</p>
        <h2 id="module-quiz-title">Vérifie tes acquis</h2>
        <p>Réponds aux deux questions pour revoir le sujet et le livrable du module.</p>
      </div>
      <form onSubmit={submitQuiz}>
        {questions.map((question, index) => (
          <fieldset className="module-quiz-question" key={question.id}>
            <legend><span>{index + 1}</span>{question.prompt}</legend>
            <div className="module-quiz-options">
              {question.options.map((option) => {
                const selected = answers[question.id] === option.id;
                const resultClass = checked
                  ? option.isCorrect
                    ? ' is-correct'
                    : selected
                      ? ' is-incorrect'
                      : ''
                  : '';

                return (
                  <label className={`module-quiz-option${selected ? ' is-selected' : ''}${resultClass}`} key={option.id}>
                    <input
                      type="radio"
                      name={`${module.slug}-${question.id}`}
                      value={option.id}
                      checked={selected}
                      onChange={() => updateAnswer(question.id, option.id)}
                    />
                    <span>{option.label}</span>
                  </label>
                );
              })}
            </div>
            {checked && (
              <p className="module-quiz-feedback" role="status">
                {answers[question.id] === question.options.find((option) => option.isCorrect)?.id
                  ? 'Bonne réponse.'
                  : `À revoir : ${question.options.find((option) => option.isCorrect)?.label}.`}
              </p>
            )}
          </fieldset>
        ))}
        <div className="module-quiz-actions">
          <button className="button button-primary" type="submit" disabled={!complete}>
            {checked ? 'Mettre à jour le résultat' : 'Vérifier mes réponses'}
          </button>
          {checked && <p className="module-quiz-score" aria-live="polite">Résultat : {score} / {questions.length}</p>}
        </div>
      </form>
    </section>
  );
}
