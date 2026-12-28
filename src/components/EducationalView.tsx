import { ArrowLeft, LineChart, BookOpen, ExternalLink, Satellite, Database, Activity, Cloud } from 'lucide-react';
import { useState } from 'react';

interface EducationalViewProps {
  onBack: () => void;
}

export default function EducationalView({ onBack }: EducationalViewProps) {
  const [tab, setTab] = useState<'tendencias' | 'educativas'>('tendencias');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-gray-900">
      {/* Header (no navbar) */}
      <header className="border-b border-gray-800 bg-gray-900/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Volver</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Title */}
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-white mb-2">Tendencias Históricas & Educación</h1>
          <p className="text-gray-300">Explora tendencias de calidad del aire y material educativo basado en fuentes oficiales de NASA.</p>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-800 mb-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setTab('tendencias')}
              className={`pb-3 px-1 font-medium transition-colors border-b-2 ${
                tab === 'tendencias' ? 'text-green-400 border-green-400' : 'text-gray-400 border-transparent hover:text-gray-300 hover:border-gray-700'
              }`}
            >
              Tendencias Históricas
            </button>
            <button
              onClick={() => setTab('educativas')}
              className={`pb-3 px-1 font-medium transition-colors border-b-2 ${
                tab === 'educativas' ? 'text-green-400 border-green-400' : 'text-gray-400 border-transparent hover:text-gray-300 hover:border-gray-700'
              }`}
            >
              Visualizaciones Educativas
            </button>
          </div>
        </div>

        {tab === 'tendencias' ? (
          <section className="space-y-8">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl shadow-md p-6 border border-gray-800 hover:border-green-500/50 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <Activity className="w-5 h-5 text-green-400" />
                  <h3 className="text-white font-semibold">NO₂ troposférico</h3>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Observaciones satelitales (Aura/OMI, TROPOMI) muestran descensos sostenidos de NO₂ en numerosos centros urbanos desde ~2005, asociados a controles de emisiones y mejoras vehiculares. Eventos puntuales (p. ej., 2020) registraron reducciones temporales por cambios en movilidad.
                </p>
                <a
                  className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 text-sm mt-3"
                  href="https://earthobservatory.nasa.gov/" target="_blank" rel="noopener noreferrer"
                >
                  Ver artículos de NASA Earth Observatory <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl shadow-md p-6 border border-gray-800 hover:border-green-500/50 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <Cloud className="w-5 h-5 text-green-400" />
                  <h3 className="text-white font-semibold">Ozono (O₃) troposférico</h3>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  El ozono a nivel del suelo presenta tendencias regionales mixtas. NASA ha documentado aumentos durante olas de calor e incendios y mejoras donde los precursores (NOₓ/VOC) han disminuido. La columna de ozono se monitorea con Aura e instrumentos posteriores.
                </p>
                <a
                  className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 text-sm mt-3"
                  href="https://aura.gsfc.nasa.gov/" target="_blank" rel="noopener noreferrer"
                >
                  Misión Aura (GSFC) <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl shadow-md p-6 border border-gray-800 hover:border-green-500/50 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <LineChart className="w-5 h-5 text-green-400" />
                  <h3 className="text-white font-semibold">Aerosoles (AOD) & PM</h3>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  La Profundidad Óptica de Aerosoles (AOD) observada por MODIS/VIIRS sugiere descensos de sulfatos por control de SO₂ y aumentos regionales por incendios y polvo. El vínculo con PM₂.₅ depende de condiciones locales y tipo de partícula.
                </p>
                <a
                  className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 text-sm mt-3"
                  href="https://giovanni.gsfc.nasa.gov/giovanni/" target="_blank" rel="noopener noreferrer"
                >
                  Explorar en NASA Giovanni <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Data Sources */}
            <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl shadow-md p-6 border border-gray-800">
              <div className="flex items-center gap-3 mb-4">
                <Satellite className="w-5 h-5 text-green-400" />
                <h2 className="text-2xl font-bold text-white">Fuentes de datos (NASA)</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-gray-800 p-4">
                  <h3 className="text-white font-semibold">TEMPO — Monitoreo horario (N. América)</h3>
                  <p className="text-gray-300 text-sm mt-1">Instrumento geoestacionario para NO₂, O₃, HCHO y más, con resolución sub-urbana horaria.</p>
                  <a className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 text-sm mt-2" href="https://science.nasa.gov/mission/tempo/" target="_blank" rel="noopener noreferrer">Ficha de la misión <ExternalLink className="w-4 h-4" /></a>
                </div>

                <div className="rounded-xl border border-gray-800 p-4">
                  <h3 className="text-white font-semibold">Aura/OMI — NO₂, O₃, SO₂</h3>
                  <p className="text-gray-300 text-sm mt-1">Serie histórica clave desde 2004 para tendencias urbanas y regionales.</p>
                  <a className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 text-sm mt-2" href="https://aura.gsfc.nasa.gov/omi.html" target="_blank" rel="noopener noreferrer">Instrumento OMI <ExternalLink className="w-4 h-4" /></a>
                </div>

                <div className="rounded-xl border border-gray-800 p-4">
                  <h3 className="text-white font-semibold">MODIS / VIIRS — AOD</h3>
                  <p className="text-gray-300 text-sm mt-1">Aerosoles de columna para evaluar humo, polvo y contaminación regional.</p>
                  <a className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 text-sm mt-2" href="https://modis.gsfc.nasa.gov/data/dataprod/mod04.php" target="_blank" rel="noopener noreferrer">Producto MOD04 <ExternalLink className="w-4 h-4" /></a>
                </div>

                <div className="rounded-xl border border-gray-800 p-4">
                  <h3 className="text-white font-semibold">MERRA‑2 — Reanálisis</h3>
                  <p className="text-gray-300 text-sm mt-1">Campos consistentes de aerosol y gases para contexto histórico y modelado.</p>
                  <a className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 text-sm mt-2" href="https://gmao.gsfc.nasa.gov/reanalysis/MERRA-2/" target="_blank" rel="noopener noreferrer">Acerca de MERRA‑2 <ExternalLink className="w-4 h-4" /></a>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-gray-800 p-4">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-green-400" />
                    <h4 className="text-white font-semibold">Earthdata Search</h4>
                  </div>
                  <p className="text-gray-300 text-sm mt-1">Buscador oficial para localizar y descargar colecciones de NASA.</p>
                  <a className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 text-sm mt-2" href="https://search.earthdata.nasa.gov/" target="_blank" rel="noopener noreferrer">Abrir Earthdata <ExternalLink className="w-4 h-4" /></a>
                </div>
                <div className="rounded-xl border border-gray-800 p-4">
                  <div className="flex items-center gap-2">
                    <LineChart className="w-4 h-4 text-green-400" />
                    <h4 className="text-white font-semibold">Giovanni (GSFC)</h4>
                  </div>
                  <p className="text-gray-300 text-sm mt-1">Visualización y análisis sin código de múltiples variables atmosféricas.</p>
                  <a className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 text-sm mt-2" href="https://giovanni.gsfc.nasa.gov/giovanni/" target="_blank" rel="noopener noreferrer">Abrir Giovanni <ExternalLink className="w-4 h-4" /></a>
                </div>
              </div>

              <p className="text-xs text-gray-400 mt-6">Nota: Las gráficas en esta vista son ilustrativas. Para series reales, emplea los enlaces oficiales de NASA (Giovanni/Earthdata) o integra APIs de terceros.</p>
            </div>
          </section>
        ) : (
          <section className="space-y-8">
            {/* Educational Visualizations */}
            <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl shadow-md p-6 border border-gray-800">
              <div className="flex items-center gap-3 mb-4">
                <BookOpen className="w-5 h-5 text-green-400" />
                <h2 className="text-2xl font-bold text-white">¿Qué mide cada contaminante?</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {[
                  {
                    title: 'NO₂ (Dióxido de nitrógeno)',
                    points: [
                      'Indicador de emisiones del tráfico y combustión.',
                      'Relacionado con formación de ozono y partículas finas (PM₂.₅).',
                      'NASA lo observa con TEMPO (horario) y Aura/OMI (histórico).'
                    ],
                  },
                  {
                    title: 'O₃ (Ozono a nivel del suelo)',
                    points: [
                      'Formado fotoquímicamente a partir de NOₓ y VOCs.',
                      'Afecta vías respiratorias; episodios en olas de calor.',
                      'Columna total/hacia la tropósfera monitoreada por Aura.'
                    ],
                  },
                  {
                    title: 'PM₂.₅ (Partículas finas)',
                    points: [
                      'Diámetro ≤2.5 µm; penetran profundamente en pulmones.',
                      'Fuentes: combustión, humo de incendios, reacciones secundarias.',
                      'AOD satelital (MODIS/VIIRS) aporta contexto espacial.'
                    ],
                  },
                  {
                    title: 'HCHO (Formaldehído)',
                    points: [
                      'Trazador de VOC biogénicos y pirogénicos (incendios).',
                      'Útil para inferir emisiones de isopreno y química fotoquímica.',
                      'Observado desde TEMPO a escala horaria.'
                    ],
                  },
                  {
                    title: 'Aerosoles (AOD)',
                    points: [
                      'Medida de la atenuación de la luz por partículas en columna.',
                      'No es igual a PM₂.₅, pero suele correlacionar bajo ciertas condiciones.',
                      'Productos MODIS/VIIRS proporcionan cobertura global.'
                    ],
                  },
                ].map((item) => (
                  <div key={item.title} className="rounded-xl border border-gray-800 p-4">
                    <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                    <ul className="list-disc pl-5 text-gray-300 text-sm space-y-1">
                      {item.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-sm text-gray-400">
                Fuentes: NASA TEMPO, Aura/OMI, MODIS/VIIRS, documentación GSFC.
              </div>
            </div>

            {/* Interpretation */}
            <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl shadow-md p-6 border border-gray-800">
              <div className="flex items-center gap-3 mb-3">
                <LineChart className="w-5 h-5 text-green-400" />
                <h2 className="text-xl font-bold text-white">Cómo interpretar AOD vs PM₂.₅</h2>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                AOD mide la cantidad de aerosoles a lo largo de toda la columna atmosférica, mientras que PM₂.₅ es una concentración cerca de la superficie. La relación depende del tipo de partícula, humedad relativa y mezclado vertical. Por ello, se usa AOD junto con modelos (p. ej., MERRA‑2) y estaciones de superficie para estimar PM₂.₅ con mayor precisión.
              </p>
            </div>

            {/* Official Resources */}
            <div className="bg-gray-900/80 backdrop-blur-sm rounded-2xl shadow-md p-6 border border-gray-800">
              <div className="flex items-center gap-3 mb-4">
                <Satellite className="w-5 h-5 text-green-400" />
                <h2 className="text-2xl font-bold text-white">Recursos oficiales</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <a className="rounded-xl border border-gray-800 p-4 hover:border-green-500/50 transition-colors" href="https://science.nasa.gov/mission/tempo/" target="_blank" rel="noopener noreferrer">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-semibold">NASA TEMPO</span>
                    <ExternalLink className="w-4 h-4 text-green-400" />
                  </div>
                  <p className="text-gray-300 text-sm mt-1">Misión de observación horaria de la calidad del aire en Norteamérica.</p>
                </a>
                <a className="rounded-xl border border-gray-800 p-4 hover:border-green-500/50 transition-colors" href="https://giovanni.gsfc.nasa.gov/giovanni/" target="_blank" rel="noopener noreferrer">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-semibold">NASA Giovanni</span>
                    <ExternalLink className="w-4 h-4 text-green-400" />
                  </div>
                  <p className="text-gray-300 text-sm mt-1">Explorador para graficar series históricas (NO₂, AOD, O₃, etc.).</p>
                </a>
                <a className="rounded-xl border border-gray-800 p-4 hover:border-green-500/50 transition-colors" href="https://search.earthdata.nasa.gov/" target="_blank" rel="noopener noreferrer">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-semibold">Earthdata Search</span>
                    <ExternalLink className="w-4 h-4 text-green-400" />
                  </div>
                  <p className="text-gray-300 text-sm mt-1">Buscador unificado de datos satelitales de NASA.</p>
                </a>
                <a className="rounded-xl border border-gray-800 p-4 hover:border-green-500/50 transition-colors" href="https://aura.gsfc.nasa.gov/omi.html" target="_blank" rel="noopener noreferrer">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-semibold">Aura/OMI</span>
                    <ExternalLink className="w-4 h-4 text-green-400" />
                  </div>
                  <p className="text-gray-300 text-sm mt-1">Instrumento clave para tendencias de gases traza desde 2004.</p>
                </a>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}