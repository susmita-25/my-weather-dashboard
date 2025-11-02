import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY as string;
const BASE_URL = "https://api.openweathermap.org/data/2.5/";
const GEO_URL = "https://api.openweathermap.org/geo/1.0/";

export const weatherApi = createApi({
  reducerPath: "weatherApi",
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  tagTypes: ["Current", "Forecast", "Geocode"],

  endpoints: (build) => ({
    getCurrentByCity: build.query<
      any,
      { city: string; units?: "metric" | "imperial" }
    >({
      query: ({ city, units = "metric" }) =>
        `weather?q=${encodeURIComponent(city)}&units=${units}&appid=${API_KEY}`,
      providesTags: (result, error, arg) => [
        { type: "Current", id: arg.city },
      ],
    }),

    // 🌦 5–7 day forecast (One Call API)
    getForecastByCoords: build.query<
      any,
      { lat: number; lon: number; units?: "metric" | "imperial" }
    >({
      query: ({ lat, lon, units = "metric" }) =>
        `onecall?lat=${lat}&lon=${lon}&units=${units}&exclude=minutely&appid=${API_KEY}`,
      providesTags: (result, error, arg) => [
        { type: "Forecast", id: `${arg.lat}-${arg.lon}` },
      ],
    }),

    // 🔍 City autocomplete (Geocoding API)
    geocodeCity: build.query<any, { q: string }>({
      query: ({ q }) =>
        `${GEO_URL}direct?q=${encodeURIComponent(q)}&limit=5&appid=${API_KEY}`,
      providesTags: ["Geocode"],
    }),
  }),
});

// ✅ Export auto-generated hooks for use in components
export const {
  useGetCurrentByCityQuery,
  useGetForecastByCoordsQuery,
  useGeocodeCityQuery,
} = weatherApi;
