import { Provider } from "react-redux";

// Optional: Tailwind or your CSS
import { store } from "./app/store";
import Dashboard from "./components/Dashboard";
import UnitToggle from "./components/UnitToggle";
import "./index.css";

/**
 * App — root component for the Weather Analytics Dashboard.
 * Provides Redux store, global layout, and renders the Dashboard.
 */
function App() {
  return (
    <Provider store={store}>
      <div className="min-h-screen bg-gradient-to-br from-sky-100 to-blue-200 p-4">
        <header className="flex flex-col sm:flex-row justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-sky-800">
            🌦️ Weather Analytics Dashboard
          </h1>
          <div className="mt-2 sm:mt-0">
            <UnitToggle />
          </div>
        </header>

        <main>
          <Dashboard />
        </main>

        <footer className="text-center text-sm text-gray-600 mt-8">
          Data from <a href="https://openweathermap.org/" className="underline" target="_blank" rel="noreferrer">OpenWeatherMap</a>
        </footer>
      </div>
    </Provider>
  );
}

export default App;
