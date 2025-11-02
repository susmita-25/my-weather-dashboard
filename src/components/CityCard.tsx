import React from 'react';
import { useGetCurrentByCityQuery } from '../api/weatherApi';
import { addFavorite, removeFavorite } from '../features/favorites/favoritesSlice';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';

export default function CityCard({ city, onOpen }: { city: string; onOpen: () => void }) {
  const prefs = useAppSelector((s) => s.preferences);
  const dispatch = useAppDispatch();
  // Poll every 60s to keep data fresh
  const { data, error, isLoading } = useGetCurrentByCityQuery(
  { city, units: prefs.units },
  { refetchOnMountOrArgChange: true, pollingInterval: 60_000 } // works in all versions
);

//   const { data, error, isLoading } = useGetCurrentByCityQuery({ city, units: prefs.units }, { refetchOnMountOrArgChange: true, refetchInterval: 60_000 });

  if (isLoading) return <div className="p-4 border rounded">Loading...</div>;
  if (error || !data) return <div className="p-4 border rounded">Error</div>;

  const temp = Math.round(data.main.temp);
  const icon = data.weather?.[0]?.icon;
  const humidity = data.main.humidity;
  const wind = data.wind.speed;

  return (
    <div className="p-4 border rounded flex flex-col justify-between">
      <div className="flex justify-between items-start">
        <div>
          <div className="font-bold">{data.name}</div>
          <div className="text-sm">{data.weather?.[0]?.main}</div>
        </div>
        <div className="text-3xl">
          {temp}°{prefs.units === 'metric' ? 'C' : 'F'}
        </div>
      </div>
      <div className="mt-2 flex justify-between items-center">
        <div className="text-sm">H: {humidity}%</div>
        <div className="text-sm">W: {wind} m/s</div>
      </div>
      <div className="mt-3 flex gap-2">
        <button className="text-sm px-2 py-1 border rounded" onClick={onOpen}>Details</button>
        <button className="text-sm px-2 py-1 border rounded" onClick={() => dispatch(addFavorite({ id: data.name, name: data.name }))}>★</button>
      </div>
    </div>
  );
}
