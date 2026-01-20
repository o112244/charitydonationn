import { useEffect, useState } from 'react';
import { Shield, Droplet, CloudRain, Heart } from 'lucide-react';
import { supabase, Cause } from '../lib/supabase';

const iconMap: Record<string, React.ReactNode> = {
  shield: <Shield className="w-12 h-12" />,
  droplet: <Droplet className="w-12 h-12" />,
  'cloud-rain': <CloudRain className="w-12 h-12" />,
  heart: <Heart className="w-12 h-12" />,
};

export default function Causes() {
  const [causes, setCauses] = useState<Cause[]>([]);
  const [loading, setLoading] = useState(true);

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
    setLoading(false);
  };

  const getProgress = (current: number, goal: number) => {
    return Math.min((current / goal) * 100, 100);
  };

  if (loading) {
    return (
      <section id="causes" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-600">Loading causes...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="causes" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Where Your Donation Goes
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Every dollar you contribute directly supports our mission to help those in need around the world.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {causes.map((cause) => (
            <div
              key={cause.id}
              className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border border-gray-100"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-rose-100 text-rose-600 p-4 rounded-xl">
                  {iconMap[cause.icon]}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{cause.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{cause.description}</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm font-semibold">
                  <span className="text-gray-700">
                    ${cause.current_amount.toLocaleString()} raised
                  </span>
                  <span className="text-gray-500">
                    of ${cause.goal_amount.toLocaleString()}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-rose-500 to-orange-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${getProgress(cause.current_amount, cause.goal_amount)}%` }}
                  />
                </div>
                <p className="text-sm text-gray-600">
                  {getProgress(cause.current_amount, cause.goal_amount).toFixed(0)}% of goal reached
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
