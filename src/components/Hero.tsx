import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollToDonate = () => {
    const element = document.getElementById('donate');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 via-orange-50 to-amber-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
          Together, We Can
          <span className="block text-rose-600">Change Lives</span>
        </h1>
        <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
          Join us in bringing hope, clean water, and emergency relief to communities worldwide.
          Every donation makes a real difference.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={scrollToDonate}
            className="bg-rose-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-rose-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2"
          >
            Make a Donation
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => document.getElementById('causes')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-50 transition-all border-2 border-gray-200"
          >
            Learn More
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <p className="text-4xl font-bold text-rose-600 mb-2">150K+</p>
            <p className="text-gray-600">Lives Impacted</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <p className="text-4xl font-bold text-rose-600 mb-2">45</p>
            <p className="text-gray-600">Countries</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <p className="text-4xl font-bold text-rose-600 mb-2">1.2M+</p>
            <p className="text-gray-600">Clean Water Access</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <p className="text-4xl font-bold text-rose-600 mb-2">24/7</p>
            <p className="text-gray-600">Emergency Response</p>
          </div>
        </div>
      </div>
    </section>
  );
}
