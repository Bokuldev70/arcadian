import { Leaf, Info } from 'lucide-react';

export default function HealthWellness() {
  // Placeholder data for essential oils grid
  const essentialOils = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    name: `Essential Oil ${i + 1}`,
    botanicalName: `Botanical Name ${i + 1}`,
    profile: "Earthy, herbaceous, slightly sweet.",
    uses: "Aromatherapy, topical application (diluted).",
  }));

  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="bg-[#F5F2EB] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#003366] tracking-tight mb-6">
            Health & Wellness Products
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Pure, clinical-grade essential oils steam-distilled from botanicals grown in our Arcadian plantations.
          </p>
        </div>
      </section>

      {/* Grid of Essential Oils */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-gray-200 pb-4">
            <div>
              <h2 className="text-3xl font-bold text-[#003366]">Essential Oils Range</h2>
              <p className="text-gray-600 mt-2">100% pure and traceable extracts.</p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center text-sm text-gray-500 bg-gray-50 px-4 py-2 rounded-md border border-gray-100">
              <Leaf className="h-4 w-4 mr-2 text-[#0088FF]" aria-hidden="true" />
              Sourced from Arcadia, Greece
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {essentialOils.map((oil) => (
              <div key={oil.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
                <div className="h-48 bg-gray-50 relative p-6 flex items-center justify-center border-b border-gray-100">
                  <div className="w-16 h-32 bg-[#003366] rounded-sm flex items-center justify-center text-white text-xs text-center p-2 shadow-inner relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-8 bg-[#002244]"></div>
                    <span className="relative z-10 font-mono text-[10px] tracking-widest opacity-80">OIL</span>
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-gray-900 mb-1 leading-tight">{oil.name}</h3>
                  <p className="text-xs text-gray-500 italic mb-4 font-serif">{oil.botanicalName}</p>
                  
                  <div className="space-y-3 mb-6 flex-grow">
                    <div>
                      <span className="text-xs font-semibold text-gray-900 uppercase tracking-wider">Aroma Profile</span>
                      <p className="text-sm text-gray-600 mt-1">{oil.profile}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-gray-900 uppercase tracking-wider">Popular Uses</span>
                      <p className="text-sm text-gray-600 mt-1">{oil.uses}</p>
                    </div>
                  </div>
                  
                  <button 
                    className="w-full text-center px-4 py-2 border border-gray-300 font-medium rounded text-gray-700 hover:bg-gray-50 hover:text-[#003366] hover:border-[#003366] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#003366]"
                    aria-label={`View details for ${oil.name}`}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Practice & Safety */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 items-start">
            <div className="md:w-1/3">
              <div className="flex items-center gap-3 mb-4">
                <Info className="h-8 w-8 text-[#003366]" aria-hidden="true" />
                <h2 className="text-2xl font-bold text-[#003366]">Best Practice & Safety</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Essential oils are highly concentrated plant extracts. Proper usage and dilution are critical for safety and efficacy.
              </p>
            </div>
            <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Dilution is Key</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Never apply undiluted essential oils directly to the skin. Always mix with a suitable carrier oil before topical application.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Not for Internal Use</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Our essential oils are not intended for ingestion unless explicitly stated and directed by a qualified healthcare professional.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Keep Away from Pets</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Many essential oils are highly toxic to dogs and cats. Store securely and use with caution in households with animals.</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Medical Disclaimer</h3>
                <p className="text-sm text-gray-600 leading-relaxed">These products are not intended to diagnose, treat, cure, or prevent any disease. Consult a physician if pregnant or under medical care.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
