import { DatePicker } from './DatePicker';

interface Props {
  date: Date;
  onDateChange: (date: Date) => void;
}

const DATE_FMT = new Intl.DateTimeFormat(undefined, {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});

export function Header({ date, onDateChange }: Props) {
  return (
    <header className="header">
      <div className="header__title">
        <span className="header__title-main">SOLAR SYSTEM</span>
        <span className="header__title-sep">/</span>
        <span className="header__title-sub">BAUHAUS</span>
      </div>
      <div className="header__date">
        <span className="header__date-label">{DATE_FMT.format(date).toUpperCase()}</span>
        <DatePicker value={date} onChange={onDateChange} />
      </div>
    </header>
  );
}
