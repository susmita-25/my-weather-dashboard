import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Brush,
} from "recharts";
import dayjs from "dayjs";

type WindChartProps = {
  hourly: any[]; // hourly data from weather API
};

/**
 * WindChart — shows wind speed and optionally direction for upcoming hours
 * Example data: forecast.hourly
 */
export default function WindChart({ hourly }: WindChartProps) {
  // Prepare data points for chart
  const data = hourly.slice(0, 24).map((h) => ({
    time: dayjs.unix(h.dt).format("HH:mm"),
    speed: h.wind_speed,
    direction: h.wind_deg, // in degrees (0–360)
  }));

  // Tooltip formatter for direction (convert to cardinal)
  const formatDirection = (deg: number) => {
    const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    return dirs[Math.round(deg / 45) % 8];
  };

  return (
    <div style={{ width: "100%", height: 260 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis
            dataKey="speed"
            label={{
              value: "Wind Speed (m/s)",
              angle: -90,
              position: "insideLeft",
            }}
          />
          <Tooltip
            formatter={(value: number, name: string, entry: any) => {
              if (name === "direction") return [formatDirection(value), "Dir"];
              return [`${value.toFixed(1)} m/s`, "Speed"];
            }}
          />
          <Line
            type="monotone"
            dataKey="speed"
            stroke="#00BFFF"
            strokeWidth={2}
            dot={false}
            name="Speed"
          />
          {/* Optional: show direction as second line (comment out if not needed) */}
          <Line
            type="monotone"
            dataKey="direction"
            stroke="#8884d8"
            dot={false}
            name="Direction (°)"
            yAxisId={1}
          />
          <Brush dataKey="time" height={25} stroke="#00BFFF" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
