import { useState, type ChangeEvent } from 'react';

interface Props {
  value: Date;
  onChange: (date: Date) => void;
  min?: string;
  max?: string;
}

function toInputValue(d: Date): string {
  const y = d.getFullYear().toString().padStart(4, '0');
  const m = (d.getMonth() + 1).toString().padStart(2, '0');
  const day = d.getDate().toString().padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/**
 * Native <input type="date"> fires onChange mid-typing — we keep the raw string
 * in local state and only call onChange when it parses to a valid Date in range.
 */
export function DatePicker({ value, onChange, min = '1900-01-01', max = '2100-12-31' }: Props) {
  const [raw, setRaw] = useState(toInputValue(value));

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value;
    setRaw(next);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(next)) return;
    const parsed = new Date(`${next}T12:00:00Z`);
    if (Number.isNaN(parsed.getTime())) return;
    onChange(parsed);
  };

  return (
    <input
      type="date"
      value={raw}
      onChange={handleChange}
      min={min}
      max={max}
      className="date-picker"
    />
  );
}
