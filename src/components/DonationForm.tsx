import { useState, useEffect } from 'react';
import { Heart, CheckCircle } from 'lucide-react';
import { supabase, Cause, Donation } from '../lib/supabase';

export default function DonationForm() {
  const [causes, setCauses] = useState<Cause[]>([]);
  const [selectedAmount, setSelectedAmount] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [selectedCause, setSelectedCause] = useState<string>('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    donor_name: '',
    donor_email: '',
    message: '',
  });

  const suggestedAmounts = [25, 50, 100, 250, 500, 1000];

  useEffect(() => {
    fetchCauses();
  }, []);

  const fetchCauses = async () => {
    const { data, error } = await supabase
      .from('causes')
      .select('*')
      .order('created_at', { ascending: true });

    if (!error && data) {
      setCauses(data);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const donationAmount = customAmount ? parseFloat(customAmount) : selectedAmount;

    if (donationAmount <= 0 || isNaN(donationAmount)) {
      alert('Please enter a valid donation amount');
      setLoading(false);
      return;
    }

    const donation: Donation = {
      donor_name: formData.donor_name,
      donor_email: formData.donor_email,
      amount: donationAmount,
      cause_id: selectedCause || undefined,
      message: formData.message,
      is_anonymous: isAnonymous,
    };

    const { error } = await supabase.from('donations').insert([donation]);

    if (error) {
      alert('There was an error processing your donation. Please try again.');
      console.error(error);
    } else {
      setShowSuccess(true);
      setFormData({ donor_name: '', donor_email: '', message: '' });
      setCustomAmount('');
      setSelectedAmount(50);
      setSelectedCause('');
      setIsAnonymous(false);

      setTimeout(() => setShowSuccess(false), 5000);
    }

    setLoading(false);
  };

  if (showSuccess) {
    return (
      <section id="donate" className="py-20 bg-gradient-to-br from-rose-50 via-orange-50 to-amber-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-2xl p-12 text-center">
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Thank You!</h3>
            <p className="text-xl text-gray-600 mb-6">
              Your generous donation will make a real difference in the lives of those we serve.
            </p>
            <p className="text-gray-500">
              A confirmation email has been sent to your inbox.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="mt-8 bg-rose-600 text-white px-8 py-3 rounded-full hover:bg-rose-700 transition-colors"
            >
              Make Another Donation
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="donate" className="py-20 bg-gradient-to-br from-rose-50 via-orange-50 to-amber-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Make a Donation
          </h2>
          <p className="text-xl text-gray-600">
            Your generosity brings hope and help to those who need it most
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-12">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-4">
                Select Amount
              </label>
              <div className="grid grid-cols-3 gap-3 mb-4">
                {suggestedAmounts.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => {
                      setSelectedAmount(amount);
                      setCustomAmount('');
                    }}
                    className={`py-3 px-4 rounded-xl font-semibold transition-all ${
                      selectedAmount === amount && !customAmount
                        ? 'bg-rose-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    ${amount}
                  </button>
                ))}
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg font-semibold">
                  $
                </span>
                <input
                  type="number"
                  placeholder="Custom amount"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-rose-500 focus:outline-none text-lg"
                  min="1"
                  step="0.01"
                />
              </div>
            </div>

            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-4">
                Choose a Cause (Optional)
              </label>
              <select
                value={selectedCause}
                onChange={(e) => setSelectedCause(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-rose-500 focus:outline-none text-gray-700"
              >
                <option value="">Where most needed</option>
                {causes.map((cause) => (
                  <option key={cause.id} value={cause.id}>
                    {cause.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-2">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={formData.donor_name}
                onChange={(e) => setFormData({ ...formData, donor_name: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-rose-500 focus:outline-none"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={formData.donor_email}
                onChange={(e) => setFormData({ ...formData, donor_email: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-rose-500 focus:outline-none"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-2">
                Message (Optional)
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-rose-500 focus:outline-none resize-none"
                rows={4}
                placeholder="Leave a message of hope..."
              />
            </div>

            <div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="w-5 h-5 text-rose-600 rounded focus:ring-rose-500"
                />
                <span className="text-gray-700">Make this donation anonymous</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-rose-600 text-white py-4 rounded-xl text-lg font-semibold hover:bg-rose-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 shadow-lg"
            >
              {loading ? (
                'Processing...'
              ) : (
                <>
                  <Heart className="w-5 h-5" fill="currentColor" />
                  Complete Donation
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
