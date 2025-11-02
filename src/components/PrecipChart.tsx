import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Brush,
} from "recharts";
import dayjs from "dayjs";

type PrecipChartProps = {
  hourly: any[]; // forecast.hourly array from OpenWeatherMap One Call API
};

/**
 * PrecipChart — shows precipitation volume over upcoming hours
 * Handles both rain and snow fields from weather data.
 */
export default function PrecipChart({ hourly }: PrecipChartProps) {
  // Prepare chart data (first 24 hours)
  const data = hourly.slice(0, 24).map((h) => ({
    time: dayjs.unix(h.dt).format("HH:mm"),
    precipitation: h.rain?.["1h"] || h.snow?.["1h"] || 0,
  }));

  return (
    <div style={{ width: "100%", height: 260 }}>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis
            label={{
              value: "Precipitation (mm)",
              angle: -90,
              position: "insideLeft",
            }}
          />
          <Tooltip
            formatter={(value: number) => [`${value.toFixed(2)} mm`, "Precipitation"]}
          />
          <Bar
            dataKey="precipitation"
            fill="#4FC3F7"
            name="Precipitation"
            radius={[4, 4, 0, 0]}
          />
          <Brush dataKey="time" height={25} stroke="#4FC3F7" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
