import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Products() {
  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="bg-[#F5F2EB] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#003366] tracking-tight mb-6">
            Our Product Categories
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Discover our range of EU-compliant wellness solutions, formulated with precision and care from our Arcadian plantations to final production.
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:gap-16">
            
            {/* Category 1 */}
            <div className="flex flex-col md:flex-row bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="md:w-2/5 aspect-w-4 aspect-h-3 md:aspect-none relative bg-gray-100">
                <img 
                  src="https://picsum.photos/seed/dogsupplements/800/600" 
                  alt="Pet supplements in softgel form" 
                  className="object-cover w-full h-full absolute inset-0 md:relative"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center md:w-3/5">
                <div className="uppercase tracking-wider text-sm font-semibold text-[#0088FF] mb-2">Complementary Feed</div>
                <h2 className="text-3xl font-bold text-[#003366] mb-4">Pet & Animal Wellness</h2>
                <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                  Targeted softgel formulations designed to support the everyday vitality, joint mobility, and skin health of dogs and cats. Manufactured under strict EU guidelines.
                </p>
                <div>
                  <Link 
                    to="/pet-wellness" 
                    className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-[#003366] hover:bg-[#002244] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#003366] transition-colors"
                  >
                    View Pet Supplements
                    <ArrowRight className="ml-2 -mr-1 h-5 w-5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Category 2 */}
            <div className="flex flex-col md:flex-row-reverse bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="md:w-2/5 aspect-w-4 aspect-h-3 md:aspect-none relative bg-gray-100">
                <img 
                  src="https://picsum.photos/seed/aromamists/800/600" 
                  alt="Aroma mist spray bottles" 
                  className="object-cover w-full h-full absolute inset-0 md:relative"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center md:w-3/5">
                <div className="uppercase tracking-wider text-sm font-semibold text-[#0088FF] mb-2">Environmental Care</div>
                <h2 className="text-3xl font-bold text-[#003366] mb-4">Pet Friendly Aroma Mists</h2>
                <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                  Safely neutralize odors and refresh your home environment with our carefully balanced aroma mists, formulated specifically to be safe around pets.
                </p>
                <div>
                  <Link 
                    to="/pet-wellness#aroma-mists" 
                    className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-[#003366] hover:bg-[#002244] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#003366] transition-colors"
                  >
                    Explore Aroma Mists
                    <ArrowRight className="ml-2 -mr-1 h-5 w-5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Category 3 */}
            <div className="flex flex-col md:flex-row bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="md:w-2/5 aspect-w-4 aspect-h-3 md:aspect-none relative bg-gray-100">
                <img 
                  src="https://picsum.photos/seed/essentialoils2/800/600" 
                  alt="Essential oil extraction" 
                  className="object-cover w-full h-full absolute inset-0 md:relative"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center md:w-3/5">
                <div className="uppercase tracking-wider text-sm font-semibold text-[#0088FF] mb-2">Pure Extracts</div>
                <h2 className="text-3xl font-bold text-[#003366] mb-4">Essential Oils</h2>
                <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                  Clinical-grade essential oils steam-distilled from botanicals grown in our Arcadian plantations. Pure, traceable, and rigorously tested.
                </p>
                <div>
                  <Link 
                    to="/health-wellness" 
                    className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-semibold rounded-md text-white bg-[#003366] hover:bg-[#002244] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#003366] transition-colors"
                  >
                    View Essential Oils
                    <ArrowRight className="ml-2 -mr-1 h-5 w-5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
