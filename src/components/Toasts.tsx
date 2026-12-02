import { Sparkles, X } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';

/** Avisos breves de XP e insignias. La región se anuncia a lectores de pantalla. */
export function Toasts() {
  const { toasts, dismissToast } = useProgress();
  return (
    <div className="toasts" role="status" aria-live="polite" aria-atomic="false">
      {toasts.map((t) => (
        <div key={t.id} className="toast">
          <Sparkles size={18} aria-hidden="true" />
          <span>{t.text}</span>
          <button type="button" className="icon-btn icon-btn-sm" onClick={() => dismissToast(t.id)} aria-label="Cerrar aviso">
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
