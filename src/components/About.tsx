import { Award, Lightbulb, Heart, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  const values = [
    {
      icon: <Lightbulb size={24} />,
      title: 'Innovation First',
      description: 'We stay ahead of the curve, leveraging cutting-edge technologies to deliver future-proof solutions'
    },
    {
      icon: <Award size={24} />,
      title: 'Quality Excellence',
      description: 'Every project meets the highest standards of quality, security, and performance'
    },
    {
      icon: <Heart size={24} />,
      title: 'Client Success',
      description: 'Your success is our success. We build lasting partnerships based on trust and results'
    },
    {
      icon: <TrendingUp size={24} />,
      title: 'Continuous Growth',
      description: 'We invest in our teams and technologies to ensure we always deliver exceptional value'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="order-2 lg:order-1">
            <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full mb-4">
              About Us
            </div>
            <h2 className="text-4xl lg:text-5xl text-gray-900 mb-6">
              Bridging Innovation and Excellence
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              NeuroLink Consulting was founded with a vision to democratize access to world-class technology services. We combine the expertise of global best practices with the dynamism of Africa's emerging tech talent.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Our team of experts specializes in web design, AI solutions, and providing dedicated offshore development teams. We've helped over 150 companies transform their digital presence and scale their technical capabilities.
            </p>
            <p className="text-lg text-gray-600">
              Whether you're a startup looking to build your first product or an enterprise seeking to expand your development capacity, NeuroLink Consulting is your trusted partner for innovation and growth.
            </p>
          </div>

          <div className="order-1 lg:order-2 relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl opacity-20 blur-xl"></div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbnN1bHRpbmd8ZW58MXx8fHwxNzY0NjU3MzgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Business consulting"
              className="relative rounded-2xl shadow-2xl w-full h-[400px] object-cover"
            />
          </div>
        </div>

        <div>
          <h3 className="text-3xl text-gray-900 text-center mb-12">
            Our Core Values
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center text-blue-600 mx-auto mb-4">
                  {value.icon}
                </div>
                <h4 className="text-xl text-gray-900 mb-2">
                  {value.title}
                </h4>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
