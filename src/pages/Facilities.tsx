import { ShieldCheck, Factory, Leaf, FlaskConical, ArrowRight } from 'lucide-react';

export default function Facilities() {
  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="bg-[#F5F2EB] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#003366] tracking-tight mb-6">
            Facilities, Services & Quality Systems
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            From seed to wellness. We oversee every step of the manufacturing process to ensure uncompromising quality and EU compliance.
          </p>
        </div>
      </section>

      {/* 1. Overview & Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#003366] mb-6">From Seed to Wellness</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Our journey begins in the pristine herb plantations of Arcadia, Greece. We cultivate our botanicals with care, ensuring the highest quality raw materials.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Through advanced steam distillation and state-of-the-art softgel manufacturing, we transform these natural resources into premium, compliant wellness products ready for distribution across Europe and beyond.
              </p>
              <div className="flex items-center gap-4 text-[#003366] font-semibold">
                <span className="flex items-center gap-2"><Leaf className="h-5 w-5" /> Plantations</span>
                <ArrowRight className="h-4 w-4 text-gray-400" />
                <span className="flex items-center gap-2"><FlaskConical className="h-5 w-5" /> Distillation</span>
                <ArrowRight className="h-4 w-4 text-gray-400" />
                <span className="flex items-center gap-2"><Factory className="h-5 w-5" /> Production</span>
              </div>
            </div>
            <div className="aspect-w-16 aspect-h-12 bg-gray-100 rounded-2xl overflow-hidden shadow-lg">
              <img 
                src="https://picsum.photos/seed/arcadia/800/600" 
                alt="Herb plantations in Arcadia, Greece" 
                className="object-cover w-full h-full"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2, 3, 4. The Process */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#003366] mb-4">Our Infrastructure</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">A vertically integrated approach to quality-driven manufacturing.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Step 1 */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 flex flex-col h-full">
              <div className="h-12 w-12 bg-[#F5F2EB] rounded-full flex items-center justify-center mb-6">
                <Leaf className="h-6 w-6 text-[#003366]" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Herb Plantations</h3>
              <p className="text-gray-600 leading-relaxed flex-grow">
                Located in Arcadia, Greece, our plantations benefit from the unique Mediterranean microclimate. We employ sustainable agricultural practices to cultivate botanicals rich in active compounds.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 flex flex-col h-full">
              <div className="h-12 w-12 bg-[#F5F2EB] rounded-full flex items-center justify-center mb-6">
                <FlaskConical className="h-6 w-6 text-[#003366]" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Steam Distillation</h3>
              <p className="text-gray-600 leading-relaxed flex-grow">
                Our modern distillation facilities extract essential oils with precision, preserving the delicate aromatic profiles and therapeutic properties of the raw plant material without chemical solvents.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 flex flex-col h-full">
              <div className="h-12 w-12 bg-[#F5F2EB] rounded-full flex items-center justify-center mb-6">
                <Factory className="h-6 w-6 text-[#003366]" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Softgel Manufacturing</h3>
              <p className="text-gray-600 leading-relaxed flex-grow">
                We operate a state-of-the-art encapsulation facility. We focus on quality-driven manufacturing for our own brands, ensuring every softgel meets rigorous specifications before release.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Quality, Safety & Certifications */}
      <section className="py-20 bg-[#003366] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Quality, Safety & Certifications</h2>
              <p className="text-lg text-blue-100 leading-relaxed mb-8">
                Compliance is not an afterthought; it is built into our infrastructure. We adhere to the highest European standards for feed and cosmetic production.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <ShieldCheck className="h-8 w-8 text-[#0088FF] mr-4 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="text-xl font-semibold mb-2">ISO 9001 & 22000</h3>
                    <p className="text-blue-100 text-sm leading-relaxed">Comprehensive quality management systems ensuring consistent product quality and safety across all operations.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <ShieldCheck className="h-8 w-8 text-[#0088FF] mr-4 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="text-xl font-semibold mb-2">HACCP Certified</h3>
                    <p className="text-blue-100 text-sm leading-relaxed">Rigorous hazard analysis and critical control points implemented throughout our manufacturing processes.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <ShieldCheck className="h-8 w-8 text-[#0088FF] mr-4 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Organic Standards</h3>
                    <p className="text-blue-100 text-sm leading-relaxed">Commitment to organic cultivation and processing methods where applicable, ensuring purity and environmental responsibility.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#002244] p-10 rounded-2xl border border-blue-800/50 shadow-2xl">
              <h3 className="text-2xl font-bold mb-6 text-center">Partner Services</h3>
              <p className="text-blue-100 text-center mb-8 leading-relaxed">
                While our primary focus is our own brand, we selectively offer private label manufacturing for partners who share our commitment to quality.
              </p>
              <div className="bg-white rounded-lg p-6 text-gray-900">
                <div className="text-center mb-4">
                  <span className="text-sm font-semibold uppercase tracking-wider text-gray-500">Inquiry Form Placeholder</span>
                </div>
                <div className="border-2 border-dashed border-gray-300 rounded-md p-8 flex flex-col items-center justify-center text-center bg-gray-50">
                  <p className="text-gray-500 mb-4">HubSpot Form Integration Ready</p>
                  <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md font-medium cursor-not-allowed" disabled>
                    Load Form
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
