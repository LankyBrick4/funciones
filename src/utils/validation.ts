const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  return value.length <= 120 && EMAIL_RE.test(value.trim());
}

export type FieldErrors<K extends string> = Partial<Record<K, string>>;

export function hasErrors<K extends string>(errors: FieldErrors<K>): boolean {
  return Object.values(errors).some((e) => typeof e === 'string' && e.length > 0);
}

export function validateEmail(value: string): string | undefined {
  if (!value.trim()) return 'Escribe tu correo electrónico.';
  if (!isValidEmail(value)) return 'El correo no parece válido. Revisa que tenga la forma nombre@dominio.com.';
  return undefined;
}

export function validateName(value: string): string | undefined {
  const v = value.trim();
  if (!v) return 'Escribe tu nombre.';
  if (v.length < 2) return 'El nombre debe tener al menos 2 caracteres.';
  if (v.length > 60) return 'El nombre es demasiado largo (máximo 60 caracteres).';
  return undefined;
}
