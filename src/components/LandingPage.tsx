import { CheckCircle2 } from 'lucide-react';

interface LandingPageProps {
  onViewAirQuality: () => void;
  onHowItWorks: () => void;
}

export default function LandingPage({ onViewAirQuality, onHowItWorks }: LandingPageProps) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Brand gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-700 via-emerald-800 to-slate-950" />

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl w-full text-center space-y-8">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight">
            Raphi — Clear Air, On Time
          </h1>

          <p className="text-xl sm:text-2xl text-white/90 font-medium max-w-3xl mx-auto">
            Hyperlocal air quality forecasts powered by NASA TEMPO satellite data, ground stations, and weather models.
          </p>

          <div className="flex items-center justify-center gap-6 pt-2">
            <span className="px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-emerald-200 text-sm font-semibold tracking-wide">
              NASA Space Apps Challenge
            </span>
            <span className="px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-sky-200 text-sm font-semibold tracking-wide">
              TEMPO · OpenAQ · NOAA
            </span>
          </div>

          <div className="space-y-4 max-w-2xl mx-auto pt-6">
            <div className="flex items-center justify-start space-x-3 text-white">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" />
              <span className="text-lg sm:text-xl text-left">24–72 hour neighborhood-level air quality forecasts.</span>
            </div>
            <div className="flex items-center justify-start space-x-3 text-white">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" />
              <span className="text-lg sm:text-xl text-left">Personalized early-warning pollution alerts.</span>
            </div>
            <div className="flex items-center justify-start space-x-3 text-white">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" />
              <span className="text-lg sm:text-xl text-left">Interactive geospatial maps by atmospheric pollutant.</span>
            </div>
            <div className="flex items-center justify-start space-x-3 text-white">
              <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0" />
              <span className="text-lg sm:text-xl text-left">Real-time health & outdoor activity recommendations.</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <button
              onClick={onViewAirQuality}
              className="w-full sm:w-auto px-8 py-4 bg-emerald-500 text-white text-lg font-semibold rounded-lg hover:bg-emerald-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Explore Air Quality Now
            </button>
            <button
              onClick={onHowItWorks}
              className="w-full sm:w-auto px-8 py-4 bg-white/15 border border-white/30 text-white text-lg font-semibold rounded-lg hover:bg-white/25 transition-all duration-200 shadow-lg"
            >
              How Does Raphi Work?
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-0 right-0 text-center">
          <p className="text-white/70 text-sm">
            Open Earth Data · NASA TEMPO · OpenAQ · NOAA
          </p>
        </div>
      </div>
    </div>
  );
}
