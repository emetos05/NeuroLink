import { Users, Clock, DollarSign, Target, CheckCircle2, Globe2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function OffshoreTeams() {
  const benefits = [
    {
      icon: <Users size={24} />,
      title: 'Top-Tier Talent',
      description: 'Access to highly skilled developers and engineers from Africa\'s thriving tech ecosystem'
    },
    {
      icon: <DollarSign size={24} />,
      title: 'Cost-Effective',
      description: 'Reduce development costs by up to 60% without compromising on quality'
    },
    {
      icon: <Clock size={24} />,
      title: 'Time Zone Advantage',
      description: 'Strategic overlap with European and American time zones for seamless collaboration'
    },
    {
      icon: <Target size={24} />,
      title: 'Dedicated Teams',
      description: 'Teams that work exclusively for you, fully integrated with your processes'
    }
  ];

  const expertise = [
    'Software Engineering',
    'AI & Machine Learning',
    'Full-Stack Development',
    'Mobile Development',
    'DevOps & Cloud',
    'Data Science',
    'Quality Assurance',
    'UI/UX Design'
  ];

  return (
    <section id="offshore" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full mb-4">
            <Globe2 size={16} />
            <span>Offshore Development Teams</span>
          </div>
          <h2 className="text-4xl lg:text-5xl text-gray-900 mb-4">
            Elite African Tech Talent at Your Service
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Scale your development capacity with our carefully vetted teams from Africa's fastest-growing tech hubs
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl opacity-20 blur-xl"></div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1755705152396-4b719047af56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwdGVjaCUyMHRlYW18ZW58MXx8fHwxNzY0Njc1NzQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="African tech team"
              className="relative rounded-2xl shadow-2xl w-full h-[400px] object-cover"
            />
          </div>

          <div>
            <h3 className="text-3xl text-gray-900 mb-6">
              Why Choose Our Offshore Teams?
            </h3>
            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center text-blue-600">
                    {benefit.icon}
                  </div>
                  <div>
                    <h4 className="text-gray-900 mb-1">
                      {benefit.title}
                    </h4>
                    <p className="text-gray-600">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-3xl text-gray-900 mb-6">
                Our Expertise Areas
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {expertise.map((skill, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle2 size={20} className="text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8">
              <h4 className="text-2xl text-gray-900 mb-4">
                How It Works
              </h4>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center">
                    1
                  </div>
                  <div>
                    <h5 className="text-gray-900 mb-1">Define Your Needs</h5>
                    <p className="text-sm text-gray-600">Tell us about your project requirements and team size</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center">
                    2
                  </div>
                  <div>
                    <h5 className="text-gray-900 mb-1">Meet Your Team</h5>
                    <p className="text-sm text-gray-600">We match you with pre-vetted developers aligned with your needs</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center">
                    3
                  </div>
                  <div>
                    <h5 className="text-gray-900 mb-1">Start Building</h5>
                    <p className="text-sm text-gray-600">Your dedicated team integrates seamlessly and starts delivering</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
