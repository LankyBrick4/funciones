import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getGame } from '../data/games';
import { GameRunner } from '../components/GameRunner';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { NotFoundPage } from './NotFoundPage';

export function GamePage() {
  const { id } = useParams();
  const game = getGame(id);
  useDocumentTitle(game ? game.title : 'Reto no encontrado');

  if (!game) {
    return (
      <NotFoundPage
        title="Reto no encontrado"
        message="Ese reto no existe. Elige uno de la lista."
        backTo="/jugar"
        backLabel="Ver los retos"
      />
    );
  }

  return (
    <div className="container page narrow">
      <Link to="/jugar" className="back-link">
        <ArrowLeft size={18} aria-hidden="true" /> Todos los retos
      </Link>
      <header className="page-header">
        <p className="eyebrow">Reto · {game.level}</p>
        <h1>{game.title}</h1>
        <p className="lead">{game.description}</p>
      </header>
      <GameRunner game={game} />
    </div>
  );
}
