import { useState } from 'react';
import { useGeocodeCityQuery } from '../api/weatherApi';
import useDebounce from '../hooks/useDebounce';

export default function SearchBar({ onSelect }: { onSelect: (item: any) => void }) {
  const [q, setQ] = useState('');
  const debQ = useDebounce(q, 400);
  const { data = [], isLoading, isError } = useGeocodeCityQuery({ q: debQ }, { skip: !debQ });

  return (
    <div className="relative">
      <input
        className="border rounded p-2 w-full"
        placeholder="Search city..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      {debQ && (
        <div className="absolute bg-white shadow mt-1 w-full max-h-56 overflow-auto z-10">
          {isLoading && <div className="p-2">Searching...</div>}
          {isError && <div className="p-2 text-red-500">Error fetching results</div>}
          {!isLoading && data.length === 0 && <div className="p-2">No results</div>}
          {data.map((item: any, idx: number) => (
            <div
              key={idx}
              className="p-2 hover:bg-gray-100 cursor-pointer"
              onClick={() => {
                onSelect(item);
                setQ('');
              }}
            >
              {item.name}{item.state ? `, ${item.state}` : ''}{item.country ? `, ${item.country}` : ''}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}