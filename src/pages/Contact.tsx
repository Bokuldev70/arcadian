import { Mail, Phone, MapPin, Building2, ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <div className="flex flex-col w-full">
      {/* Header */}
      <section className="bg-[#F5F2EB] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-[#003366] tracking-tight mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Get in touch with our team for general inquiries, product information, or distribution opportunities.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Left Column: Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-[#003366] mb-8">Get in Touch</h2>
              
              <div className="space-y-8 mb-12">
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-[#F5F2EB] p-3 rounded-full">
                    <Building2 className="h-6 w-6 text-[#003366]" aria-hidden="true" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Company</h3>
                    <p className="text-gray-600">Arcadian Secret by Alexpant Ltd.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-[#F5F2EB] p-3 rounded-full">
                    <MapPin className="h-6 w-6 text-[#003366]" aria-hidden="true" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Headquarters & Production</h3>
                    <p className="text-gray-600">Arcadia, Greece<br />(Full address available upon request)</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-[#F5F2EB] p-3 rounded-full">
                    <Phone className="h-6 w-6 text-[#003366]" aria-hidden="true" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Phone</h3>
                    <p className="text-gray-600">+30 (XXX) XXX-XXXX</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-[#F5F2EB] p-3 rounded-full">
                    <Mail className="h-6 w-6 text-[#003366]" aria-hidden="true" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Email</h3>
                    <p className="text-gray-600">info@arcadiansecret.com</p>
                  </div>
                </div>
              </div>

              {/* Link to Alexpant */}
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">About the Manufacturer</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Arcadian Secret is a brand developed and produced by Alexpant Ltd, a leading Greek manufacturer specializing in high-quality botanical extracts and wellness products.
                </p>
                <a 
                  href="https://alexpant.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-[#003366] font-semibold hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#003366] rounded-sm"
                >
                  Visit Alexpant.com <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Column: Form */}
            <div>
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
                <h3 className="text-2xl font-bold text-[#003366] mb-6">Send a Message</h3>
                
                {/* Form Placeholder */}
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 flex flex-col items-center justify-center text-center bg-gray-50 min-h-[500px]">
                  <p className="text-gray-500 mb-4 font-medium">HubSpot Form Integration Ready</p>
                  <div className="text-sm text-gray-400 max-w-sm mx-auto mb-8 space-y-4">
                    <p>Form fields will include:</p>
                    <ul className="list-disc list-inside text-left">
                      <li>Name</li>
                      <li>Email</li>
                      <li>Inquiry Type (Dropdown: General / Distributor / Press)</li>
                      <li>Message</li>
                      <li>Consent Checkbox (GDPR Compliant)</li>
                    </ul>
                  </div>
                  <button className="px-6 py-3 bg-gray-200 text-gray-700 rounded-md font-medium cursor-not-allowed flex items-center gap-2" disabled>
                    Load Contact Form <ArrowRight className="h-4 w-4" />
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
