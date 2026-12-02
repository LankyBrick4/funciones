import { useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Info, Send } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { FormField } from '../components/FormField';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { hasErrors, validateEmail, validateName, type FieldErrors } from '../utils/validation';

const TOPICS = ['Duda sobre un contenido', 'Sugerencia', 'Reportar un error', 'Otro tema'] as const;

type Field = 'name' | 'email' | 'topic' | 'message';

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

const EMPTY: FormState = { name: '', email: '', topic: '', message: '' };

function validate(v: FormState): FieldErrors<Field> {
  const errors: FieldErrors<Field> = {};
  const name = validateName(v.name);
  if (name) errors.name = name;
  const email = validateEmail(v.email);
  if (email) errors.email = email;
  if (!v.topic) errors.topic = 'Elige un tema.';
  const m = v.message.trim();
  if (!m) errors.message = 'Escribe tu mensaje.';
  else if (m.length < 10) errors.message = 'El mensaje es muy corto: cuéntanos un poco más (mínimo 10 caracteres).';
  else if (m.length > 1000) errors.message = 'El mensaje es demasiado largo (máximo 1000 caracteres).';
  return errors;
}

export function ContactPage() {
  useDocumentTitle('Contacto');
  const [values, setValues] = useState<FormState>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [attempted, setAttempted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sentName, setSentName] = useState('');
  const confirmRef = useRef<HTMLDivElement>(null);

  const errors = validate(values);
  const visible = (f: Field) => (touched[f] || attempted ? errors[f] : undefined);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setAttempted(true);
    if (hasErrors(errors)) return;
    // Demostración: no se envía nada a ningún servidor.
    setSentName(values.name.trim());
    setSubmitted(true);
    window.setTimeout(() => confirmRef.current?.focus(), 0);
  }

  function reset() {
    setValues(EMPTY);
    setTouched({});
    setAttempted(false);
    setSubmitted(false);
  }

  return (
    <div className="container page narrow">
      <PageHeader
        eyebrow="Contacto"
        title="Escríbenos"
        intro="Cuéntanos una duda, una sugerencia o un error que hayas encontrado."
      />

      <div className="callout callout-info">
        <Info size={22} aria-hidden="true" className="callout-icon" />
        <div>
          <p className="callout-title">Formulario de demostración</p>
          <p className="callout-body">
            Esta versión no tiene servidor ni correo configurado: al pulsar “Enviar” solo se comprueban los campos. Tu mensaje no se envía ni se guarda en ningún lugar.
          </p>
        </div>
      </div>

      {submitted ? (
        <div className="card confirm-card" tabIndex={-1} ref={confirmRef} role="status">
          <CheckCircle2 size={40} aria-hidden="true" className="result-icon" />
          <h2>¡Formulario validado, {sentName}!</h2>
          <p>
            Los datos son correctos. Como esto es una demostración, <strong>el mensaje no fue enviado por correo</strong> ni almacenado.
            Cuando se conecte un servicio real, este mismo formulario podrá enviarlo.
          </p>
          <button type="button" className="btn btn-secondary" onClick={reset}>
            Escribir otro mensaje
          </button>
        </div>
      ) : (
        <form className="card form" onSubmit={onSubmit} noValidate aria-label="Formulario de contacto">
          <FormField label="Nombre" error={visible('name')}>
            {(p) => (
              <input
                {...p}
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={(e) => set('name', e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, name: true }))}
              />
            )}
          </FormField>

          <FormField label="Correo electrónico" error={visible('email')}>
            {(p) => (
              <input
                {...p}
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => set('email', e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, email: true }))}
              />
            )}
          </FormField>

          <FormField label="Tema" error={visible('topic')}>
            {(p) => (
              <select
                {...p}
                value={values.topic}
                onChange={(e) => set('topic', e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, topic: true }))}
              >
                <option value="">Selecciona un tema…</option>
                {TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            )}
          </FormField>

          <FormField label="Mensaje" error={visible('message')} hint={`${values.message.trim().length} / 1000 caracteres`}>
            {(p) => (
              <textarea
                {...p}
                rows={6}
                value={values.message}
                onChange={(e) => set('message', e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, message: true }))}
              />
            )}
          </FormField>

          <button type="submit" className="btn btn-primary">
            <Send size={18} aria-hidden="true" /> Enviar (demostración)
          </button>
        </form>
      )}
    </div>
  );
}
