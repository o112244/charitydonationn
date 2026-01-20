import { Users, Globe, Droplet, Shield, Heart, Handshake } from 'lucide-react';

export default function Impact() {
  const stats = [
    { icon: <Users className="w-8 h-8" />, value: '150,000+', label: 'Lives Impacted', color: 'from-rose-500 to-pink-500' },
    { icon: <Globe className="w-8 h-8" />, value: '45', label: 'Countries Served', color: 'from-orange-500 to-amber-500' },
    { icon: <Droplet className="w-8 h-8" />, value: '1.2M+', label: 'Access to Clean Water', color: 'from-blue-500 to-cyan-500' },
    { icon: <Shield className="w-8 h-8" />, value: '25,000+', label: 'War Victims Helped', color: 'from-green-500 to-emerald-500' },
    { icon: <Heart className="w-8 h-8" />, value: '50,000+', label: 'Children Supported', color: 'from-purple-500 to-pink-500' },
    { icon: <Handshake className="w-8 h-8" />, value: '10,000+', label: 'Volunteers Worldwide', color: 'from-teal-500 to-blue-500' },
  ];

  const stories = [
    {
      image: 'https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Clean Water for Rural Communities',
      description: 'We built 150 wells in East Africa, providing clean drinking water to over 75,000 people.',
      location: 'Kenya & Tanzania',
    },
    {
      image: 'https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Emergency Relief Operations',
      description: 'Rapid response teams delivered food, shelter, and medical care to 15,000 storm survivors.',
      location: 'Southeast Asia',
    },
    {
      image: 'https://images.pexels.com/photos/6647021/pexels-photo-6647021.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Supporting War Refugees',
      description: 'Established safe shelters and provided essential supplies to families displaced by conflict.',
      location: 'Middle East',
    },
  ];

  return (
    <section id="impact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Our Impact Worldwide
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Thanks to our generous donors and dedicated volunteers, we're making a measurable difference every day.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border border-gray-100"
            >
              <div className={`bg-gradient-to-br ${stat.color} text-white w-16 h-16 rounded-xl flex items-center justify-center mb-4`}>
                {stat.icon}
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</p>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Recent Success Stories</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {stories.map((story, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <p className="text-sm font-semibold text-rose-600 mb-2">{story.location}</p>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{story.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{story.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
