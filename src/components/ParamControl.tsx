import { useEffect, useId, useRef, useState } from 'react';
import { fmt } from '../utils/plot';

interface ParamControlProps {
  /** Símbolo del parámetro, por ejemplo "a". */
  symbol: string;
  /** Descripción corta que acompaña al símbolo. */
  description: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}

/**
 * Parámetro numérico controlable con deslizador (ratón, teclado, táctil) o escribiendo el valor.
 */
export function ParamControl({ symbol, description, value, min, max, step, onChange }: ParamControlProps) {
  const id = useId();
  const [text, setText] = useState(fmt(value));
  const focused = useRef(false);

  // Mantiene el campo de texto sincronizado cuando cambia el deslizador (salvo mientras se escribe).
  useEffect(() => {
    if (!focused.current) setText(fmt(value));
  }, [value]);

  function onText(raw: string) {
    setText(raw);
    const n = Number(raw.replace(',', '.'));
    if (raw.trim() !== '' && Number.isFinite(n) && n >= min && n <= max) {
      onChange(n === 0 ? 0 : n);
    }
  }

  return (
    <div className="param">
      <div className="param-head">
        <label htmlFor={`${id}-range`} className="param-label">
          <span className="param-symbol">{symbol}</span> <span>{description}</span>
        </label>
        <div className="param-number">
          <label htmlFor={`${id}-num`} className="sr-only">
            Valor numérico de {symbol} (entre {min} y {max})
          </label>
          <input
            id={`${id}-num`}
            type="text"
            inputMode="decimal"
            value={text}
            onFocus={() => {
              focused.current = true;
            }}
            onChange={(e) => onText(e.target.value)}
            onBlur={() => {
              focused.current = false;
              setText(fmt(value));
            }}
            aria-describedby={`${id}-help`}
          />
        </div>
      </div>
      <input
        id={`${id}-range`}
        className="range"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-valuetext={`${symbol} = ${fmt(value)}`}
      />
      <p id={`${id}-help`} className="param-help">
        Entre {min} y {max}
      </p>
    </div>
  );
}
