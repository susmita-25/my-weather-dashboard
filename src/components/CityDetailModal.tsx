import React from 'react';
import { useGetForecastByCoordsQuery, useGetCurrentByCityQuery } from '../api/weatherApi';
import TempChart from './TempChart';
import PrecipChart from './PrecipChart';
import WindChart from './WindChart';
import { useAppSelector } from '../hooks/reduxHooks';

export default function CityDetailModal({ cityName, onClose, lat, lon }: { cityName: string; onClose: () => void; lat?: number; lon?: number }) {
  const prefs = useAppSelector(s => s.preferences);

  // If coords provided, use them; otherwise fetch current city to get coords
  const current = useGetCurrentByCityQuery({ city: cityName, units: prefs.units }, { skip: !!lat && !!lon ? true : false });
  const coords = lat && lon ? { lat, lon } : current.data ? { lat: current.data.coord.lat, lon: current.data.coord.lon } : null;

  const { data: forecast } = useGetForecastByCoordsQuery({ lat: coords?.lat!, lon: coords?.lon!, units: prefs.units }, { skip: !coords });

  if (!forecast) return <div>Loading details...</div>;

  // forecast.hourly is an array (48 items), forecast.daily is 7 items
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-11/12 md:w-3/4 lg:w-2/3 rounded p-4 max-h-[90vh] overflow-auto">
        <div className="flex justify-between items-center">
          <h2 className="text-xl">{cityName} — Details</h2>
          <button onClick={onClose} className="p-2">Close</button>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold">Hourly (next 48h)</h3>
            <TempChart data={forecast.hourly} units={prefs.units} type="hourly" />
          </div>
          <div>
            <h3 className="font-semibold">Next 7 days</h3>
            <TempChart data={forecast.daily} units={prefs.units} type="daily" />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>Pressure: {forecast.current.pressure} hPa</div>
          <div>Dew point: {forecast.current.dew_point}°</div>
          <div>UV Index: {forecast.current.uvi}</div>
        </div>

        <div className="mt-4">
          <h3 className="font-semibold">Precipitation</h3>
          <PrecipChart hourly={forecast.hourly} />
        </div>

        <div className="mt-4">
          <h3 className="font-semibold">Wind</h3>
          <WindChart hourly={forecast.hourly} />
        </div>
      </div>
    </div>
  );
}
