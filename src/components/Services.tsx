import { Globe, Bot, Code2, Zap, Palette, Brain } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: <Palette size={32} />,
      title: 'Web Design',
      description: 'Create stunning, user-centric websites that captivate your audience and drive conversions with modern design principles.',
      features: ['Responsive Design', 'UI/UX Strategy', 'Brand Integration', 'Performance Optimized']
    },
    {
      icon: <Brain size={32} />,
      title: 'AI Agents',
      description: 'Intelligent automation solutions that streamline operations, enhance customer experiences, and unlock new possibilities.',
      features: ['Custom AI Solutions', 'Chatbots & Assistants', 'Process Automation', 'Machine Learning']
    },
    {
      icon: <Code2 size={32} />,
      title: 'Software Development',
      description: 'Full-stack development expertise delivering scalable, robust applications tailored to your business needs.',
      features: ['Custom Applications', 'API Development', 'Cloud Solutions', 'Mobile Apps']
    },
    {
      icon: <Globe size={32} />,
      title: 'Offshore Teams',
      description: 'Access top-tier African talent for your development projects. Scale quickly with dedicated teams that integrate seamlessly.',
      features: ['Vetted Developers', 'Time Zone Flexibility', 'Cost-Effective', 'Full Integration']
    },
    {
      icon: <Zap size={32} />,
      title: 'Digital Transformation',
      description: 'End-to-end consulting to modernize your technology stack and accelerate your digital journey.',
      features: ['Strategy & Planning', 'Legacy Modernization', 'Cloud Migration', 'Process Optimization']
    },
    {
      icon: <Bot size={32} />,
      title: 'AI Integration',
      description: 'Seamlessly integrate AI capabilities into your existing systems to boost productivity and innovation.',
      features: ['API Integration', 'Custom Models', 'Data Analysis', 'Workflow Automation']
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full mb-4">
            Our Services
          </div>
          <h2 className="text-4xl lg:text-5xl text-gray-900 mb-4">
            Comprehensive Digital Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From concept to deployment, we provide everything you need to succeed in the digital age
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 bg-white"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              
              <h3 className="text-2xl text-gray-900 mb-3">
                {service.title}
              </h3>
              
              <p className="text-gray-600 mb-6">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
