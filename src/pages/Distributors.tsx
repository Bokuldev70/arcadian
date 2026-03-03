import { ArrowRight, Download, HelpCircle, FileText } from 'lucide-react';

export default function Distributors() {
  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="bg-[#F5F2EB] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#003366] tracking-tight mb-6">
            For Distributors
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Partner with Arcadian Secret to bring premium, EU-compliant pet wellness and essential oil products to your market.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Left Column: Info */}
            <div>
              <h2 className="text-3xl font-bold text-[#003366] mb-6">Become a Distributor</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                We are actively seeking strategic distribution partners across Greece and the wider European Union who share our commitment to quality and responsible animal wellness.
              </p>
              
              <div className="space-y-8 mb-12">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Who It's For</h3>
                  <p className="text-gray-600 leading-relaxed">Veterinary clinics, specialized pet supply retailers, pharmacies, and established regional distributors with a focus on premium wellness products.</p>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Product Categories Available</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-2">
                    <li>Pet & Animal Wellness Supplements (Complementary Feed)</li>
                    <li>Pet Friendly Aroma Mists & Odor Removal</li>
                    <li>Clinical-Grade Essential Oils</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Logistics Basics</h3>
                  <p className="text-gray-600 leading-relaxed">All products are manufactured and dispatched from our facilities in Greece, ensuring streamlined EU distribution and compliance documentation.</p>
                </div>
              </div>

              {/* Downloads Section */}
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Download className="h-6 w-6 text-[#003366]" aria-hidden="true" />
                  <h3 className="text-xl font-bold text-gray-900">Distributor Resources</h3>
                </div>
                <p className="text-gray-600 mb-6">Access our product catalogs, technical specifications, and compliance documentation.</p>
                
                {/* HubSpot Gated Area Placeholder */}
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center text-center bg-white">
                  <FileText className="h-8 w-8 text-gray-400 mb-3" aria-hidden="true" />
                  <p className="text-sm font-medium text-gray-900 mb-2">Access Documentation Pack</p>
                  <p className="text-xs text-gray-500 mb-4">Please fill out the form to unlock downloads.</p>
                  <button className="px-4 py-2 bg-[#003366] text-white rounded-md font-medium text-sm hover:bg-[#002244] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#003366]">
                    Request Access
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Form & FAQ */}
            <div>
              {/* Form Placeholder */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 mb-12">
                <h3 className="text-2xl font-bold text-[#003366] mb-6">Distributor Inquiry</h3>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 flex flex-col items-center justify-center text-center bg-gray-50 min-h-[400px]">
                  <p className="text-gray-500 mb-4 font-medium">HubSpot Form Integration Ready</p>
                  <p className="text-sm text-gray-400 max-w-xs mx-auto mb-6">
                    Form fields will include: Company Name, Contact Person, Email, Phone, Country, Type of Business, and Message.
                  </p>
                  <button className="px-6 py-3 bg-gray-200 text-gray-700 rounded-md font-medium cursor-not-allowed flex items-center gap-2" disabled>
                    Load Inquiry Form <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* FAQ */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <HelpCircle className="h-6 w-6 text-[#003366]" aria-hidden="true" />
                  <h3 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h3>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-2">What are your lead times?</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">Standard orders within the EU are typically dispatched within 5-7 business days. Custom or large-volume orders may require 3-4 weeks lead time depending on production schedules.</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-2">What is your Minimum Order Quantity (MOQ) approach?</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">We offer flexible MOQs designed to support both emerging retailers and established distributors. Specific MOQs vary by product category and packaging requirements.</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6 border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-2">What documentation is provided?</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">All shipments include necessary EU compliance documentation, Certificates of Analysis (CoA), and detailed product specifications to support your local registration and sales efforts.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
