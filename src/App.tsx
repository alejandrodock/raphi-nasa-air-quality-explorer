import { useState } from 'react';
import LandingPage from './components/LandingPage';
import ClimateView from './components/ClimateView';
import MapView from './components/MapView';
import ForecastView from './components/ForecastView';
import EducationalView from './components/EducationalView';

function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'airQuality' | 'howItWorks' | 'map' | 'forecast' | 'educational'>('landing');

  return (
    <div className="min-h-screen">
      {currentView === 'landing' && (
        <LandingPage
          onViewAirQuality={() => setCurrentView('airQuality')}
          onHowItWorks={() => setCurrentView('howItWorks')}
        />
      )}
      {currentView === 'airQuality' && (
        <ClimateView
          onBack={() => setCurrentView('landing')}
          onNavigateToMap={() => setCurrentView('map')}
          onNavigateToForecast={() => setCurrentView('forecast')}
          onNavigateToEducational={() => setCurrentView('educational')}
        />
      )}
      {currentView === 'map' && (
        <MapView onBack={() => setCurrentView('airQuality')} />
      )}
      {currentView === 'forecast' && (
        <ForecastView onBack={() => setCurrentView('airQuality')} />
      )}
      {currentView === 'educational' && (
        <EducationalView onBack={() => setCurrentView('airQuality')} />
      )}
      {currentView === 'howItWorks' && (
        <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center px-6">
          <div className="text-center max-w-xl space-y-4">
            <h1 className="text-4xl font-bold">How Does Raphi Work?</h1>
            <p className="text-slate-300">
              Raphi combines NASA TEMPO hourly tropospheric data, OpenAQ ground sensors, and local meteorological models to deliver actionable air-quality forecasts.
            </p>
            <button
              onClick={() => setCurrentView('landing')}
              className="px-6 py-3 bg-emerald-500 text-white font-semibold rounded-lg hover:bg-emerald-600 transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
