import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw, Trophy, Gamepad2 } from 'lucide-react';
import type { Game, Question } from '../types';
import { useProgress } from '../context/ProgressContext';
import { QuestionCard, type QuestionResult } from './QuestionCard';
import { ProgressBar } from './ProgressBar';

function shuffled<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const a = copy[i] as T;
    copy[i] = copy[j] as T;
    copy[j] = a;
  }
  return copy;
}

function resultMessage(percent: number): string {
  if (percent === 100) return '¡Partida perfecta! Acertaste todo a la primera.';
  if (percent >= 70) return '¡Muy buen trabajo! Ya dominas gran parte de este tema.';
  if (percent >= 40) return 'Vas por buen camino. Repasa las explicaciones y vuelve a intentarlo.';
  return 'Es un buen comienzo. Lee las pistas y explicaciones, y prueba de nuevo: cada intento enseña algo.';
}

export function GameRunner({ game }: { game: Game }) {
  const { recordQuestion, recordGame } = useProgress();
  const [run, setRun] = useState(0);
  const [index, setIndex] = useState(0);
  const [resolved, setResolved] = useState<QuestionResult | null>(null);
  const [score, setScore] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [finished, setFinished] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Primera partida en el orden diseñado; en las siguientes se mezclan las preguntas.
  const questions: Question[] = useMemo(() => (run === 0 ? game.questions : shuffled(game.questions)), [run, game]);
  const total = questions.length;
  const question = questions[index];

  function handleCorrect() {
    if (!question) return;
    const gained = recordQuestion(question.id, true);
    if (gained > 0) setXpEarned((x) => x + gained);
  }

  function handleResolved(result: QuestionResult) {
    setResolved(result);
    if (result.firstTry) setScore((s) => s + 1);
  }

  function next() {
    if (index + 1 >= total) {
      const bonus = recordGame(game.id, score, total);
      if (bonus > 0) setXpEarned((x) => x + bonus);
      setFinished(true);
      window.setTimeout(() => headingRef.current?.focus(), 0);
      return;
    }
    setIndex((i) => i + 1);
    setResolved(null);
  }

  function restart() {
    setRun((r) => r + 1);
    setIndex(0);
    setResolved(null);
    setScore(0);
    setXpEarned(0);
    setFinished(false);
  }

  if (finished) {
    const percent = Math.round((score / total) * 100);
    return (
      <section className="card result-card" aria-labelledby="result-title">
        <Trophy size={44} aria-hidden="true" className="result-icon" />
        <h2 id="result-title" tabIndex={-1} ref={headingRef}>
          Resultado final
        </h2>
        <p className="result-score">
          {score} de {total} <span className="muted">a la primera ({percent}%)</span>
        </p>
        <p>{resultMessage(percent)}</p>
        <p className="xp-line">
          {xpEarned > 0 ? `Ganaste ${xpEarned} XP en esta partida.` : 'No ganaste XP nuevos: ya recibiste las recompensas de estas preguntas. ¡Sigue practicando!'}
        </p>
        <div className="cta-row cta-center">
          <button type="button" className="btn btn-primary" onClick={restart}>
            <RotateCcw size={18} aria-hidden="true" /> Jugar de nuevo
          </button>
          <Link to="/jugar" className="btn btn-secondary">
            <Gamepad2 size={18} aria-hidden="true" /> Elegir otro reto
          </Link>
        </div>
      </section>
    );
  }

  if (!question) return null;

  return (
    <section className="card game-card" aria-labelledby="game-progress">
      <div className="game-top">
        <p id="game-progress" className="game-count">
          Pregunta {index + 1} de {total}
        </p>
        <p className="muted small">Aciertos a la primera: {score}</p>
      </div>
      <ProgressBar
        label="Avance del reto"
        value={resolved ? index + 1 : index}
        max={total}
        valueText={`${resolved ? index + 1 : index} de ${total} resueltas`}
        tone="green"
      />
      <QuestionCard key={`${run}-${question.id}`} question={question} onCorrect={handleCorrect} onResolved={handleResolved} />
      {resolved && (
        <div className="question-actions next-row">
          <button type="button" className="btn btn-primary" onClick={next} autoFocus>
            {index + 1 >= total ? 'Ver resultado' : 'Siguiente pregunta'} <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
