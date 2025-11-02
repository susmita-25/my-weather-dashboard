import React from 'react';
import { setUnits } from '../features/preferences/preferencesSlice';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';

export default function UnitToggle() {
  const units = useAppSelector(s => s.preferences.units);
  const dispatch = useAppDispatch();
  return (
    <div className="flex gap-2">
      <button className={`px-2 py-1 border ${units==='metric' ? 'bg-slate-200':''}`} onClick={() => dispatch(setUnits('metric'))}>°C</button>
      <button className={`px-2 py-1 border ${units==='imperial' ? 'bg-slate-200':''}`} onClick={() => dispatch(setUnits('imperial'))}>°F</button>
    </div>
  );
}
