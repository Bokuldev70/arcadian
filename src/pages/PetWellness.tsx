import { ShieldCheck, Info } from 'lucide-react';

export default function PetWellness() {
  const dogSupplements = [
    { title: "Omega-3 Plus Vitality Softgels", desc: "Supports healthy coat and normal cardiovascular function." },
    { title: "Digestive Comfort & Fresh Breath", desc: "Formulated to support normal digestive health." },
    { title: "Performance & Recovery", desc: "For active dogs requiring nutritional support after exercise." },
    { title: "Senior Joint Mobility", desc: "Formulated to support joint flexibility in aging dogs." },
    { title: "Everyday Wellness", desc: "Daily complementary feed for overall vitality maintenance." },
  ];

  const catSupplements = [
    { title: "Skin & Coat Vitality Softgels", desc: "Targeted nutritional support for feline skin health." }
  ];

  return (
    <div className="flex flex-col w-full">
      {/* 1. Category Overview */}
      <section className="bg-[#F5F2EB] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-[#003366] tracking-tight mb-6">
              Pet & Animal Wellness
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Premium complementary feed softgels formulated to support the specific nutritional needs of your pets. Developed with clinical precision in Greece.
            </p>
            <div className="bg-white p-6 rounded-lg border border-blue-100 flex items-start gap-4 shadow-sm">
              <Info className="h-6 w-6 text-[#0088FF] flex-shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h3 className="font-semibold text-[#003366] mb-2">About Complementary Feed</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Our products are classified as complementary feed under EU regulations. They are intended to supplement a balanced diet and are not intended to diagnose, treat, cure, or prevent any disease. Always consult your veterinarian before introducing new supplements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dog Supplements */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 border-b border-gray-200 pb-4">
            <h2 className="text-3xl font-bold text-[#003366]">Dog Supplements</h2>
            <p className="text-gray-600 mt-2">Targeted softgel formulations for canine vitality.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {dogSupplements.map((product, idx) => (
              <div key={idx} className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
                <div className="h-56 bg-gray-50 relative p-6 flex items-center justify-center border-b border-gray-100">
                  <div className="w-32 h-40 bg-white shadow-sm border border-gray-200 rounded-md flex items-center justify-center text-gray-400 text-sm text-center p-4">
                    Product Image Placeholder
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">{product.title}</h3>
                  <p className="text-gray-600 mb-6 flex-grow leading-relaxed">{product.desc}</p>
                  <button 
                    className="w-full text-center px-4 py-3 border border-[#003366] font-semibold rounded-md text-[#003366] hover:bg-[#003366] hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#003366]"
                    aria-label={`View details for ${product.title}`}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Cat Supplements */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 border-b border-gray-200 pb-4">
            <h2 className="text-3xl font-bold text-[#003366]">Cat Supplements</h2>
            <p className="text-gray-600 mt-2">Specialized nutritional support for felines.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {catSupplements.map((product, idx) => (
              <div key={idx} className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
                <div className="h-56 bg-gray-50 relative p-6 flex items-center justify-center border-b border-gray-100">
                  <div className="w-32 h-40 bg-white shadow-sm border border-gray-200 rounded-md flex items-center justify-center text-gray-400 text-sm text-center p-4">
                    Product Image Placeholder
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">{product.title}</h3>
                  <p className="text-gray-600 mb-6 flex-grow leading-relaxed">{product.desc}</p>
                  <button 
                    className="w-full text-center px-4 py-3 border border-[#003366] font-semibold rounded-md text-[#003366] hover:bg-[#003366] hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#003366]"
                    aria-label={`View details for ${product.title}`}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Pet Friendly Aroma Mists */}
      <section id="aroma-mists" className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-[#003366] mb-6">Pet Friendly Aroma Mists & Odor Removal</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Creating a fresh environment shouldn't compromise your pet's safety. Our aroma mists are carefully formulated to neutralize odors without using harsh chemicals or essential oils known to be toxic to animals.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <ShieldCheck className="h-6 w-6 text-[#0088FF] mr-3 flex-shrink-0" aria-hidden="true" />
                  <span className="text-gray-700">Veterinarian-reviewed formulations</span>
                </li>
                <li className="flex items-start">
                  <ShieldCheck className="h-6 w-6 text-[#0088FF] mr-3 flex-shrink-0" aria-hidden="true" />
                  <span className="text-gray-700">Free from synthetic masking agents</span>
                </li>
                <li className="flex items-start">
                  <ShieldCheck className="h-6 w-6 text-[#0088FF] mr-3 flex-shrink-0" aria-hidden="true" />
                  <span className="text-gray-700">Safe for use in multi-pet households</span>
                </li>
              </ul>
              <button className="px-6 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-[#003366] hover:bg-[#002244] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#003366] transition-colors">
                View Aroma Mists Range
              </button>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="aspect-w-16 aspect-h-12 bg-gray-100 rounded-2xl overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/aromamist2/800/600" 
                  alt="Aroma mist being sprayed in a living room" 
                  className="object-cover w-full h-full"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Quality & Responsible Use */}
      <section className="py-16 bg-[#003366] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-8">Quality & Responsible Use</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="bg-[#002244] p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-3 text-blue-100">Storage Instructions</h3>
              <p className="text-sm text-blue-50 leading-relaxed">Store in a cool, dry place away from direct sunlight. Keep containers tightly closed when not in use to maintain softgel integrity.</p>
            </div>
            <div className="bg-[#002244] p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-3 text-blue-100">Not a Veterinary Replacement</h3>
              <p className="text-sm text-blue-50 leading-relaxed">Our products are complementary feeds. They are not intended to replace professional veterinary care, diagnosis, or prescribed treatments.</p>
            </div>
            <div className="bg-[#002244] p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-3 text-blue-100">Safety Disclaimers</h3>
              <p className="text-sm text-blue-50 leading-relaxed">Keep out of reach of children. If your pet experiences any adverse reaction, discontinue use immediately and consult your veterinarian.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
