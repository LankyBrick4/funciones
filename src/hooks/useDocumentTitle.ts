import { useEffect } from 'react';

export function useDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = title === 'Inicio' ? 'Funciona! — Aprende funciones matemáticas explorándolas' : `${title} · Funciona!`;
  }, [title]);
}
