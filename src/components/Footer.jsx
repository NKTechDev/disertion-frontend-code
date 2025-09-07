import { Mail, MapPin, ShieldCheck, FileText, FileCheck2, Repeat2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-8 text-sm">
        {/* Contact */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
          <p className="flex items-center gap-2 mb-2"><Mail className="w-4 h-4" /> support@ukdissertationpundits.co.uk</p>
          <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> 123 Research Lane, London, UK</p>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Company</h3>
          <ul className="space-y-2">
            <li><a href="/terms" className="hover:underline flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> Terms & Conditions</a></li>
            <li><a href="/privacy" className="hover:underline flex items-center gap-1"><FileText className="w-4 h-4" /> Privacy Policy</a></li>
            <li><a href="/cookie-policy" className="hover:underline flex items-center gap-1"><FileCheck2 className="w-4 h-4" /> Cookie Policy</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Our Services</h3>
          <ul className="space-y-2">
            <li><a href="/plagiarism-free" className="hover:underline">Plagiarism-Free Work</a></li>
            <li><a href="/revision-policy" className="hover:underline flex items-center gap-1"><Repeat2 className="w-4 h-4" /> Revision Policy</a></li>
            <li><a href="/money-back" className="hover:underline">Money Back Guarantee</a></li>
          </ul>
        </div>

        {/* Brand & Copyright */}
        <div className="flex flex-col items-start md:items-end">
          <img src="/logo.png" alt="UK Dissertation Pundits" className="h-10 mb-4" />
          <p className="text-gray-600">&copy; 2025 UK Dissertation Pundits</p>
          <p className="text-gray-600 text-xs">All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
