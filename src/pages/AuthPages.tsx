import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Info, LogIn, UserPlus } from 'lucide-react';
import { FormField } from '../components/FormField';
import { PageHeader } from '../components/PageHeader';
import { useAuth } from '../context/AuthContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { hasErrors, validateEmail, validateName, type FieldErrors } from '../utils/validation';

function DemoNotice() {
  return (
    <div className="callout callout-info">
      <Info size={22} aria-hidden="true" className="callout-icon" />
      <div>
        <p className="callout-title">Acceso de demostración</p>
        <p className="callout-body">
          Funciona! todavía no tiene servidor de cuentas. Aquí no se crea ninguna cuenta real, tu contraseña no se guarda y solo se recuerdan en este navegador el nombre y el correo que escribas. Puedes usar toda la plataforma como invitado sin entrar.
        </p>
      </div>
    </div>
  );
}

function PasswordInput(props: {
  id: string;
  'aria-invalid': boolean;
  'aria-describedby': string | undefined;
  value: string;
  onChange: (v: string) => void;
  autoComplete: string;
}) {
  const [shown, setShown] = useState(false);
  const { value, onChange, autoComplete, ...a11y } = props;
  return (
    <div className="password-wrap">
      <input
        {...a11y}
        type={shown ? 'text' : 'password'}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <button
        type="button"
        className="btn btn-ghost btn-sm show-pass"
        onClick={() => setShown((s) => !s)}
        aria-pressed={shown}
      >
        {shown ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
        <span>{shown ? 'Ocultar' : 'Mostrar'}</span>
      </button>
    </div>
  );
}

/* ───────────── Iniciar sesión ───────────── */

type LoginField = 'email' | 'password';

export function LoginPage() {
  useDocumentTitle('Entrar');
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [attempted, setAttempted] = useState(false);
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);

  const errors: FieldErrors<LoginField> = {};
  const eErr = validateEmail(email);
  if (eErr) errors.email = eErr;
  if (!password) errors.password = 'Escribe tu contraseña.';
  else if (password.length < 6) errors.password = 'La contraseña debe tener al menos 6 caracteres.';

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setAttempted(true);
    setFormError('');
    if (hasErrors(errors)) return;
    setBusy(true);
    const result = await signIn(email, password);
    setBusy(false);
    if (result.ok) navigate('/perfil');
    else setFormError(result.error);
  }

  return (
    <div className="container page narrow auth-page">
      <PageHeader eyebrow="Cuenta" title="Entrar" intro="Inicia una sesión de demostración para ver tu nombre en el perfil." />
      <DemoNotice />
      <form className="card form" onSubmit={onSubmit} noValidate aria-label="Iniciar sesión">
        {formError && (
          <p className="field-error" role="alert">
            {formError}
          </p>
        )}
        <FormField label="Correo electrónico" error={attempted ? errors.email : undefined}>
          {(p) => <input {...p} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />}
        </FormField>
        <FormField label="Contraseña" error={attempted ? errors.password : undefined} hint="Mínimo 6 caracteres. En esta demostración no se guarda.">
          {(p) => <PasswordInput {...p} value={password} onChange={setPassword} autoComplete="current-password" />}
        </FormField>
        <button type="submit" className="btn btn-primary" disabled={busy}>
          <LogIn size={18} aria-hidden="true" /> {busy ? 'Entrando…' : 'Entrar (demostración)'}
        </button>
        <p className="muted small">
          ¿Sin cuenta? <Link to="/registro">Ir al registro de demostración</Link> o{' '}
          <Link to="/">continuar como invitado</Link>.
        </p>
      </form>
    </div>
  );
}

/* ───────────── Registro ───────────── */

type RegisterField = 'name' | 'email' | 'password' | 'confirm';

export function RegisterPage() {
  useDocumentTitle('Registro');
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [attempted, setAttempted] = useState(false);
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);

  const errors: FieldErrors<RegisterField> = {};
  const nErr = validateName(name);
  if (nErr) errors.name = nErr;
  const eErr = validateEmail(email);
  if (eErr) errors.email = eErr;
  if (!password) errors.password = 'Elige una contraseña.';
  else if (password.length < 8) errors.password = 'La contraseña debe tener al menos 8 caracteres.';
  else if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) errors.password = 'Incluye al menos una letra y un número.';
  if (!confirm) errors.confirm = 'Repite la contraseña.';
  else if (confirm !== password) errors.confirm = 'Las contraseñas no coinciden.';

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setAttempted(true);
    setFormError('');
    if (hasErrors(errors)) return;
    setBusy(true);
    const result = await signUp({ name, email, password });
    setBusy(false);
    if (result.ok) navigate('/perfil');
    else setFormError(result.error);
  }

  return (
    <div className="container page narrow auth-page">
      <PageHeader eyebrow="Cuenta" title="Registro" intro="Prueba el registro de demostración. No es obligatorio para usar Funciona!." />
      <DemoNotice />
      <form className="card form" onSubmit={onSubmit} noValidate aria-label="Registro de demostración">
        {formError && (
          <p className="field-error" role="alert">
            {formError}
          </p>
        )}
        <FormField label="Nombre" error={attempted ? errors.name : undefined}>
          {(p) => <input {...p} type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />}
        </FormField>
        <FormField label="Correo electrónico" error={attempted ? errors.email : undefined}>
          {(p) => <input {...p} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />}
        </FormField>
        <FormField label="Contraseña" error={attempted ? errors.password : undefined} hint="Mínimo 8 caracteres, con letras y números. No se guarda.">
          {(p) => <PasswordInput {...p} value={password} onChange={setPassword} autoComplete="new-password" />}
        </FormField>
        <FormField label="Repite la contraseña" error={attempted ? errors.confirm : undefined}>
          {(p) => <PasswordInput {...p} value={confirm} onChange={setConfirm} autoComplete="new-password" />}
        </FormField>
        <button type="submit" className="btn btn-primary" disabled={busy}>
          <UserPlus size={18} aria-hidden="true" /> {busy ? 'Registrando…' : 'Registrarme (demostración)'}
        </button>
        <p className="muted small">
          ¿Ya probaste el acceso? <Link to="/login">Entrar</Link> o <Link to="/">continuar como invitado</Link>.
        </p>
      </form>
    </div>
  );
}
