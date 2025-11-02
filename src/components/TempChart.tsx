import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Brush, ResponsiveContainer } from 'recharts';
import dayjs from 'dayjs';

function mapHourlyToPoints(hourly: any[]) {
  return hourly.map(h => ({ t: dayjs.unix(h.dt).format('HH:mm'), temp: h.temp }));
}
function mapDailyToPoints(daily: any[]) {
  return daily.map(d => ({ t: dayjs.unix(d.dt).format('MMM D'), temp: d.temp.day }));
}

export default function TempChart({ data, units, type = 'hourly' }: { data: any[]; units: string; type?: 'hourly' | 'daily' }) {
  const points = type === 'hourly' ? mapHourlyToPoints(data) : mapDailyToPoints(data);
  return (
    <div style={{ width: '100%', height: 260 }}>
      <ResponsiveContainer>
        <LineChart data={points}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="t" />
          <YAxis domain={['auto','auto']} />
          <Tooltip />
          <Line type="monotone" dataKey="temp" stroke="#8884d8" dot={false} />
          <Brush dataKey="t" height={30} stroke="#8884d8" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
