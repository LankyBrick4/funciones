import type { AuthUser } from '../types';
import { loadUser, saveUser } from '../utils/storage';
import { isValidEmail } from '../utils/validation';

export type AuthResult = { ok: true; user: AuthUser } | { ok: false; error: string };

export interface SignUpInput {
  name: string;
  email: string;
  password: string;
}

/**
 * Contrato de autenticación. La interfaz de usuario solo depende de esto,
 * así que para conectar un servicio real basta con escribir otra implementación
 * (por ejemplo `HttpAuthService`) y exportarla como `authService`.
 */
export interface AuthService {
  /** `true` mientras no exista un backend real. La interfaz lo muestra como "demostración". */
  readonly isDemo: boolean;
  getCurrentUser(): AuthUser | null;
  signIn(email: string, password: string): Promise<AuthResult>;
  signUp(input: SignUpInput): Promise<AuthResult>;
  signOut(): Promise<void>;
}

function nameFromEmail(email: string): string {
  const local = email.split('@')[0] ?? 'Estudiante';
  const cleaned = local.replace(/[._-]+/g, ' ').trim();
  if (!cleaned) return 'Estudiante';
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

/**
 * Implementación de demostración: no hay servidor ni cuentas reales.
 * La contraseña solo se valida y se descarta; únicamente se guarda nombre y correo.
 */
class DemoAuthService implements AuthService {
  readonly isDemo = true;

  getCurrentUser(): AuthUser | null {
    return loadUser();
  }

  async signIn(email: string, _password: string): Promise<AuthResult> {
    if (!isValidEmail(email)) return { ok: false, error: 'El correo no es válido.' };
    const user: AuthUser = { name: nameFromEmail(email.trim()), email: email.trim(), demo: true };
    saveUser(user);
    return { ok: true, user };
  }

  async signUp(input: SignUpInput): Promise<AuthResult> {
    if (!isValidEmail(input.email)) return { ok: false, error: 'El correo no es válido.' };
    const user: AuthUser = { name: input.name.trim(), email: input.email.trim(), demo: true };
    saveUser(user);
    return { ok: true, user };
  }

  async signOut(): Promise<void> {
    saveUser(null);
  }
}

export const authService: AuthService = new DemoAuthService();
