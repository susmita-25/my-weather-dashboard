import React, { useState } from 'react';
import CityCard from './CityCard';
import SearchBar from './SearchBar';
import CityDetailModal from './CityDetailModal';
import { useAppSelector } from '../hooks/reduxHooks';

export default function Dashboard() {
  const favorites = useAppSelector((s) => s.favorites);
  const [selected, setSelected] = useState<{ name: string; lat?: number; lon?: number } | null>(null);

  return (
    <div className="p-4">
      <div className="mb-4">
        <SearchBar onSelect={(item) => setSelected({ name: item.name, lat: item.lat, lon: item.lon })} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {favorites.length === 0 ? (
          <div>No favorites yet. Search and add favourites.</div>
        ) : (
          favorites.map((f) => (
            <CityCard key={f.id} city={f.name} onOpen={() => setSelected({ name: f.name })} />
          ))
        )}
      </div>

      {selected && (
        <CityDetailModal
          cityName={selected.name}
          onClose={() => setSelected(null)}
          lat={selected.lat}
          lon={selected.lon}
        />
      )}
    </div>
  );
}
