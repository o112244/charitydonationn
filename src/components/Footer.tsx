import { Heart, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="w-8 h-8 text-rose-500" fill="currentColor" />
              <span className="text-xl font-bold text-white">Helping Hand Foundation</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              A global charity organization dedicated to providing humanitarian aid, clean water access,
              and emergency relief to communities in need worldwide.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-rose-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-rose-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-rose-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-rose-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#causes" className="hover:text-rose-500 transition-colors">Our Causes</a>
              </li>
              <li>
                <a href="#impact" className="hover:text-rose-500 transition-colors">Our Impact</a>
              </li>
              <li>
                <a href="#donate" className="hover:text-rose-500 transition-colors">Donate</a>
              </li>
              <li>
                <a href="#" className="hover:text-rose-500 transition-colors">About Us</a>
              </li>
              <li>
                <a href="#" className="hover:text-rose-500 transition-colors">Get Involved</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400 mb-4 md:mb-0">
            &copy; {currentYear} Helping Hand Foundation. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="hover:text-rose-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-rose-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-rose-500 transition-colors">Tax Information</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
