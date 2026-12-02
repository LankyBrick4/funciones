import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

interface NotFoundPageProps {
  title?: string;
  message?: string;
  backTo?: string;
  backLabel?: string;
}

export function NotFoundPage({
  title = 'Página no encontrada',
  message = 'La dirección que buscas no existe o fue movida. Vuelve al inicio y sigue explorando.',
  backTo = '/',
  backLabel = 'Volver al inicio',
}: NotFoundPageProps) {
  useDocumentTitle(title);
  return (
    <div className="container page narrow center-text">
      <p className="big-fx" aria-hidden="true">f(x) = ?</p>
      <h1>{title}</h1>
      <p className="lead">{message}</p>
      <Link to={backTo} className="btn btn-primary">
        {backLabel}
      </Link>
    </div>
  );
}
