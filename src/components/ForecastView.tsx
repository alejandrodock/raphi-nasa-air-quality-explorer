import { useState } from 'react';
import { ArrowLeft, Cloud, CalendarClock } from 'lucide-react';

interface ForecastViewProps {
  onBack: () => void;
}

const pollutantButtons = ['NO₂', 'O₃', 'HCHO', 'Aerosols (AI)', 'PM₂.₅', 'PM₁₀'];
const ranges = [24, 48, 72] as const;

type Range = typeof ranges[number];

export default function ForecastView({ onBack }: ForecastViewProps) {
  const [selectedPollutant, setSelectedPollutant] = useState<string>('NO₂');
  const [selectedRange, setSelectedRange] = useState<Range>(24);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-gray-900">
      {/* Header (simple, no navbar) */}
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-800 text-white hover:bg-gray-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver</span>
          </button>
          <div className="flex items-center gap-3 text-white">
            <Cloud className="w-5 h-5 text-green-400" />
            <h1 className="text-xl font-bold">Pronóstico</h1>
          </div>
          <div className="w-[90px]" />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Filters */}
        <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
              {pollutantButtons.map((p) => (
                <button
                  key={p}
                  onClick={() => setSelectedPollutant(p)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    selectedPollutant === p ? 'bg-green-500 text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <CalendarClock className="w-4 h-4 text-gray-400" />
              <div className="flex items-center gap-2 bg-gray-800 rounded-lg p-1">
                {ranges.map((r) => (
                  <button
                    key={r}
                    onClick={() => setSelectedRange(r)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                      selectedRange === r ? 'bg-green-500 text-white' : 'text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    {r}h
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Chart Placeholder */}
        <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6">
          <h2 className="text-white text-lg font-semibold mb-4">
            {selectedPollutant} · Próximas {selectedRange} horas
          </h2>
          <div className="relative h-64 bg-gradient-to-br from-green-900/20 to-transparent rounded-lg">
            <svg className="w-full h-full" viewBox="0 0 1000 250" preserveAspectRatio="none">
              <defs>
                <linearGradient id="forecastLine" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style={{ stopColor: '#22c55e', stopOpacity: 1 }} />
                  <stop offset="60%" style={{ stopColor: '#eab308', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#f97316', stopOpacity: 1 }} />
                </linearGradient>
              </defs>
              <path
                d="M 0 180 Q 120 140 240 150 T 480 120 T 720 160 T 1000 90"
                fill="none"
                stroke="url(#forecastLine)"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute bottom-0 left-0 right-0 flex justify-between px-4 text-gray-500 text-sm">
              <span>Ahora</span>
              <span>+{Math.floor(selectedRange / 3)}h</span>
              <span>+{Math.floor((selectedRange / 3) * 2)}h</span>
              <span>+{selectedRange}h</span>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: 'Mañana', emoji: '🌅', text: 'Condiciones favorables para ejercicio al aire libre.' },
            { title: 'Tarde', emoji: '🌤️', text: 'Mantén hidratación y considera sombra si eres sensible.' },
            { title: 'Noche', emoji: '🌙', text: 'Buena ventilación en interiores recomendada.' },
          ].map((card) => (
            <div key={card.title} className="bg-gray-900/80 border border-gray-800 rounded-xl p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-white font-semibold">{card.title}</h3>
                <span className="text-2xl" aria-hidden>{card.emoji}</span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">{card.text}</p>
            </div>
          ))}
        </div>

        {/* Back CTA */}
        <div className="pt-2">
          <button
            onClick={onBack}
            className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors"
          >
            Volver al clima actual
          </button>
        </div>
      </main>
    </div>
  );
}
