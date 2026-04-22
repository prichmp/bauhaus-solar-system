import { useMemo, useState } from 'react';
import { getSystemState } from './astronomy/getSystemState';
import { SolarSystem } from './render/SolarSystem';
import { Header } from './ui/Header';

function startOfToday(): Date {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  return d;
}

export default function App() {
  const [date, setDate] = useState<Date>(() => startOfToday());
  const state = useMemo(() => getSystemState(date), [date]);

  return (
    <>
      <Header date={date} onDateChange={setDate} />
      <SolarSystem state={state} />
    </>
  );
}
