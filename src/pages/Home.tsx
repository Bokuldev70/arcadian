import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Leaf, FlaskConical, Factory } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section */}
      <section className="relative bg-[#F5F2EB] py-24 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#003366] tracking-tight mb-6 leading-tight">
              Pet Supplements & Wellness Solutions Developed in Greece
            </h1>
            <p className="text-xl text-gray-700 mb-10 max-w-2xl leading-relaxed">
              Quality-driven formulations from plantation to production. Adhering to strict EU compliance standards for responsible animal wellness.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/products"
                className="inline-flex justify-center items-center px-8 py-4 border border-transparent text-base font-semibold rounded-md text-white bg-[#003366] hover:bg-[#002244] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#003366] transition-colors"
                aria-label="Explore Products"
              >
                Explore Products
                <ArrowRight className="ml-2 -mr-1 h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                to="/distributors"
                className="inline-flex justify-center items-center px-8 py-4 border-2 border-[#003366] text-base font-semibold rounded-md text-[#003366] bg-transparent hover:bg-[#003366] hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#003366] transition-colors"
                aria-label="Become a Distributor"
              >
                Become a Distributor
              </Link>
            </div>
          </div>
        </div>
        
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 opacity-10 pointer-events-none" aria-hidden="true">
          <svg width="600" height="600" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="#003366" d="M45.7,-76.4C58.9,-69.3,69.2,-55.3,77.4,-40.5C85.6,-25.7,91.7,-10.1,89.5,4.5C87.3,19.1,76.8,32.7,66.1,45.2C55.4,57.7,44.5,69.1,30.7,75.9C16.9,82.7,0.2,84.9,-15.1,81.7C-30.4,78.5,-44.3,69.9,-56.3,58.8C-68.3,47.7,-78.4,34.1,-83.4,18.6C-88.4,3.1,-88.3,-14.3,-81.4,-29.1C-74.5,-43.9,-60.8,-56.1,-46.2,-62.7C-31.6,-69.3,-15.8,-70.3,0.8,-71.5C17.4,-72.7,32.5,-83.5,45.7,-76.4Z" transform="translate(100 100)" />
          </svg>
        </div>
      </section>

      {/* 4. Proof Strip (Moved up for immediate trust) */}
      <section className="bg-white border-b border-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center text-center">
            <div className="flex flex-col items-center gap-2">
              <ShieldCheck className="h-8 w-8 text-[#003366]" aria-hidden="true" />
              <span className="text-sm font-semibold text-gray-900 tracking-wide">ISO 9001 / 22000</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <FlaskConical className="h-8 w-8 text-[#003366]" aria-hidden="true" />
              <span className="text-sm font-semibold text-gray-900 tracking-wide">HACCP Certified</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Leaf className="h-8 w-8 text-[#003366]" aria-hidden="true" />
              <span className="text-sm font-semibold text-gray-900 tracking-wide">Organic Standards</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Factory className="h-8 w-8 text-[#003366]" aria-hidden="true" />
              <span className="text-sm font-semibold text-gray-900 tracking-wide">Produced by Alexpant Ltd</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Product Pillars */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-[#003366] mb-4">Our Core Categories</h2>
            <p className="text-lg text-gray-600">
              Specialized formulations designed with strict adherence to European quality and safety standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Pillar 1 */}
            <div className="bg-[#F5F2EB] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col h-full border border-gray-100">
              <div className="aspect-w-16 aspect-h-9 bg-gray-200 w-full h-48 relative">
                <img 
                  src="https://picsum.photos/seed/dogwellness/800/600" 
                  alt="Dog receiving wellness supplement" 
                  className="object-cover w-full h-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-[#003366] mb-3">Pet & Animal Wellness</h3>
                <p className="text-gray-600 mb-6 flex-grow">
                  Complementary feed softgels formulated to support joint mobility, skin vitality, and everyday wellness for dogs and cats.
                </p>
                <Link to="/pet-wellness" className="text-[#003366] font-semibold flex items-center hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#003366] rounded-sm w-max">
                  Learn More <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="bg-[#F5F2EB] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col h-full border border-gray-100">
              <div className="aspect-w-16 aspect-h-9 bg-gray-200 w-full h-48 relative">
                <img 
                  src="https://picsum.photos/seed/aromamist/800/600" 
                  alt="Aroma mist spray bottle" 
                  className="object-cover w-full h-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-[#003366] mb-3">Pet Friendly Aroma Mists</h3>
                <p className="text-gray-600 mb-6 flex-grow">
                  Safe, carefully balanced odor removal and environmental mists designed specifically for homes with pets.
                </p>
                <Link to="/products" className="text-[#003366] font-semibold flex items-center hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#003366] rounded-sm w-max">
                  Learn More <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="bg-[#F5F2EB] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col h-full border border-gray-100">
              <div className="aspect-w-16 aspect-h-9 bg-gray-200 w-full h-48 relative">
                <img 
                  src="https://picsum.photos/seed/essentialoils/800/600" 
                  alt="Essential oil bottles and herbs" 
                  className="object-cover w-full h-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-[#003366] mb-3">Essential Oils</h3>
                <p className="text-gray-600 mb-6 flex-grow">
                  Pure essential oils distilled from our Arcadian plantations. Clinical quality for health and wellness applications.
                </p>
                <Link to="/health-wellness" className="text-[#003366] font-semibold flex items-center hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#003366] rounded-sm w-max">
                  Learn More <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Hero Products */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-[#003366] mb-2">Featured Supplements</h2>
              <p className="text-gray-600">Complementary feed for dogs and cats.</p>
            </div>
            <Link to="/pet-wellness" className="hidden sm:flex text-[#003366] font-semibold items-center hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#003366] rounded-sm">
              View All <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Omega-3 Plus Vitality Softgels", target: "Dogs", desc: "Supports healthy coat and normal cardiovascular function." },
              { title: "Senior Joint Mobility & Vitality", target: "Dogs", desc: "Formulated to support joint flexibility in aging dogs." },
              { title: "Everyday Wellness Softgels", target: "Dogs", desc: "Daily complementary feed for overall vitality maintenance." },
              { title: "Skin & Coat Vitality Softgels", target: "Cats", desc: "Targeted nutritional support for feline skin health." }
            ].map((product, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-gray-200 overflow-hidden flex flex-col">
                <div className="h-48 bg-gray-100 relative p-6 flex items-center justify-center">
                  <div className="w-24 h-32 bg-white shadow-sm border border-gray-200 rounded-md flex items-center justify-center text-gray-400 text-xs text-center p-2">
                    Product Image Placeholder
                  </div>
                  <span className="absolute top-3 right-3 bg-[#F5F2EB] text-[#003366] text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
                    {product.target}
                  </span>
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <h4 className="text-lg font-bold text-gray-900 mb-2 leading-tight">{product.title}</h4>
                  <p className="text-sm text-gray-600 mb-4 flex-grow">{product.desc}</p>
                  <p className="text-xs text-gray-500 italic mb-4">Complementary feed. Not intended to diagnose, treat, cure or prevent disease.</p>
                  <Link to="/pet-wellness" className="w-full text-center px-4 py-2 border border-[#003366] text-sm font-semibold rounded text-[#003366] hover:bg-[#003366] hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#003366]">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 sm:hidden flex justify-center">
            <Link to="/pet-wellness" className="text-[#003366] font-semibold flex items-center hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#003366] rounded-sm">
              View All Products <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Manufacturing Infrastructure Teaser */}
      <section className="py-24 bg-[#003366] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">From Seed to Wellness</h2>
              <p className="text-lg text-blue-100 mb-6 leading-relaxed">
                Our commitment to quality begins in the herb plantations of Arcadia, Greece. We oversee every step of the process—from cultivation and steam distillation to advanced softgel manufacturing.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <ShieldCheck className="h-6 w-6 text-[#0088FF] mr-3 flex-shrink-0" aria-hidden="true" />
                  <span className="text-blue-50">End-to-end traceability and quality control</span>
                </li>
                <li className="flex items-start">
                  <ShieldCheck className="h-6 w-6 text-[#0088FF] mr-3 flex-shrink-0" aria-hidden="true" />
                  <span className="text-blue-50">State-of-the-art softgel encapsulation facility</span>
                </li>
                <li className="flex items-start">
                  <ShieldCheck className="h-6 w-6 text-[#0088FF] mr-3 flex-shrink-0" aria-hidden="true" />
                  <span className="text-blue-50">Strict adherence to EU manufacturing regulations</span>
                </li>
              </ul>
              <Link
                to="/facilities"
                className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-semibold rounded-md text-[#003366] bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#003366] focus:ring-white transition-colors"
              >
                Explore Our Facilities
              </Link>
            </div>
            <div className="relative h-96 rounded-xl overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/manufacturing/800/800" 
                alt="Clean room manufacturing facility" 
                className="object-cover w-full h-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#003366] mix-blend-multiply opacity-20" aria-hidden="true"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
