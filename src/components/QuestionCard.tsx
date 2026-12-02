import { useState } from 'react';
import { CheckCircle2, Lightbulb, RotateCcw, XCircle, Eye } from 'lucide-react';
import type { Question } from '../types';
import { FunctionPlot } from './FunctionPlot';

export interface QuestionResult {
  /** Acertó en el primer intento. */
  firstTry: boolean;
  /** Pidió ver la respuesta sin acertar. */
  revealed: boolean;
}

interface QuestionCardProps {
  question: Question;
  /** Se llama cada vez que la persona responde correctamente. */
  onCorrect?: (firstTry: boolean) => void;
  /** Se llama cuando la pregunta queda resuelta (acierto o respuesta revelada). */
  onResolved?: (result: QuestionResult) => void;
}

type Status = 'idle' | 'wrong' | 'correct' | 'revealed';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

/**
 * Pregunta de opción múltiple. Usar `key={question.id}` para reiniciarla al cambiar de pregunta.
 * Los resultados se indican con icono y texto, nunca solo con color.
 */
export function QuestionCard({ question, onCorrect, onResolved }: QuestionCardProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [attempts, setAttempts] = useState(0);
  const [hintOpen, setHintOpen] = useState(false);

  const locked = status === 'correct' || status === 'revealed';
  const name = `q-${question.id}`;
  const hasPlots = question.options.some((o) => o.plot);

  function check() {
    if (selected === null) return;
    const correct = selected === question.correctIndex;
    if (correct) {
      const firstTry = attempts === 0;
      setStatus('correct');
      onCorrect?.(firstTry);
      onResolved?.({ firstTry, revealed: false });
    } else {
      setStatus('wrong');
      setAttempts((n) => n + 1);
    }
  }

  function retry() {
    setSelected(null);
    setStatus('idle');
  }

  function reveal() {
    setSelected(question.correctIndex);
    setStatus('revealed');
    onResolved?.({ firstTry: false, revealed: true });
  }

  return (
    <div className="question">
      {question.plot && (
        <FunctionPlot spec={question.plot} title="Gráfica de la pregunta" className="question-plot" />
      )}

      <fieldset className="question-fieldset" disabled={locked}>
        <legend className="question-prompt">{question.prompt}</legend>

        {question.steps && (
          <ol className="steps-list" aria-label="Solución que debes revisar">
            {question.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        )}

        <div className={`options ${hasPlots ? 'options-grid' : ''}`}>
          {question.options.map((opt, i) => {
            const isCorrect = i === question.correctIndex;
            const isSelected = selected === i;
            const showCorrect = locked && isCorrect;
            const showWrong = status === 'wrong' && isSelected;
            return (
              <label
                key={opt.text + i}
                className={`option ${isSelected ? 'is-selected' : ''} ${showCorrect ? 'is-correct' : ''} ${
                  showWrong ? 'is-wrong' : ''
                }`}
              >
                <input
                  type="radio"
                  name={name}
                  value={i}
                  checked={isSelected}
                  onChange={() => {
                    setSelected(i);
                    if (status === 'wrong') setStatus('idle');
                  }}
                />
                <span className="option-letter" aria-hidden="true">
                  {LETTERS[i]}
                </span>
                <span className="option-content">
                  {opt.plot && (
                    <FunctionPlot
                      spec={opt.plot}
                      compact
                      title={`${opt.text}: gráfica de una función`}
                      className="option-plot"
                    />
                  )}
                  <span className="option-text">{opt.text}</span>
                  {showCorrect && (
                    <span className="option-flag flag-ok">
                      <CheckCircle2 size={16} aria-hidden="true" /> Respuesta correcta
                    </span>
                  )}
                  {showWrong && (
                    <span className="option-flag flag-bad">
                      <XCircle size={16} aria-hidden="true" /> Tu elección
                    </span>
                  )}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="question-actions">
        {!locked && (
          <>
            <button type="button" className="btn btn-primary" onClick={check} disabled={selected === null || status === 'wrong'}>
              Comprobar
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setHintOpen((v) => !v)}
              aria-expanded={hintOpen}
              aria-controls={`${name}-hint`}
            >
              <Lightbulb size={18} aria-hidden="true" /> {hintOpen ? 'Ocultar pista' : 'Pedir una pista'}
            </button>
          </>
        )}
      </div>

      {hintOpen && !locked && (
        <p id={`${name}-hint`} className="hint-box">
          <Lightbulb size={18} aria-hidden="true" />
          <span>
            <strong>Pista:</strong> {question.hint}
          </span>
        </p>
      )}

      <div className="feedback-region" role="status" aria-live="polite">
        {status === 'correct' && (
          <div className="feedback feedback-ok">
            <p className="feedback-title">
              <CheckCircle2 size={22} aria-hidden="true" />
              {attempts === 0 ? '¡Correcto!' : '¡Correcto! Lo lograste al reintentar.'}
            </p>
            <p>{question.explanation}</p>
          </div>
        )}
        {status === 'wrong' && (
          <div className="feedback feedback-bad">
            <p className="feedback-title">
              <XCircle size={22} aria-hidden="true" />
              Todavía no es esa opción
            </p>
            <p>{question.feedbackIncorrect}</p>
            <div className="question-actions">
              <button type="button" className="btn btn-primary" onClick={retry}>
                <RotateCcw size={18} aria-hidden="true" /> Intentar de nuevo
              </button>
              <button type="button" className="btn btn-ghost" onClick={reveal}>
                <Eye size={18} aria-hidden="true" /> Ver la respuesta
              </button>
            </div>
            <p className="muted small">Equivocarse es parte de aprender: no pierdes puntos.</p>
          </div>
        )}
        {status === 'revealed' && (
          <div className="feedback feedback-info">
            <p className="feedback-title">
              <Eye size={22} aria-hidden="true" />
              Así se resuelve
            </p>
            <p>
              <strong>Respuesta correcta: {LETTERS[question.correctIndex]}.</strong> {question.explanation}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
