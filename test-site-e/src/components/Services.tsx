import { 
  Lightbulb, 
  Shield, 
  Plug,
  Smartphone,
  Zap,
  Camera,
  ArrowRight,
  Wifi
} from 'lucide-react';
import { useInView } from '../hooks/useInView';

const services = [
  {
    icon: Camera,
    title: 'CCTV & Security Systems',
    description: 'Comprehensive security solutions to protect your home and business. Professional installation of CCTV cameras and complete security systems.',
    features: ['HD CCTV Cameras', 'Motion Detection', 'Remote Monitoring', 'Night Vision'],
    color: 'blue',
  },
  {
    icon: Lightbulb,
    title: 'Lighting Installation',
    description: 'Expert lighting solutions for every space. From ambient lighting to task lighting, we design and install systems that transform your environment.',
    features: ['LED Upgrades', 'Indoor Lighting', 'Outdoor Lighting', 'Dimmer Systems'],
    color: 'yellow',
  },
  {
    icon: Plug,
    title: 'Power Socket Outlets',
    description: 'Professional installation and upgrading of power socket outlets. Ensure your home or business has convenient, safe access to power where you need it.',
    features: ['New Installations', 'Upgrades', 'USB Sockets', 'Outdoor Sockets'],
    color: 'blue',
  },
  {
    icon: Smartphone,
    title: 'Home Smart Systems',
    description: 'Transform your home with intelligent automation. Control lighting, security, and more from your smartphone or voice commands.',
    features: ['Smart Lighting', 'Voice Control', 'App Integration', 'Automated Scenes'],
    color: 'yellow',
  },
];

const additionalServices = [
  { icon: Shield, name: 'Safety Inspections', desc: 'Comprehensive electrical safety checks' },
  { icon: Wifi, name: 'Smart Integration', desc: 'Connect all your smart devices seamlessly' },
  { icon: Zap, name: 'Emergency Repairs', desc: 'Quick response when you need it most' },
  { icon: Lightbulb, name: 'Energy Efficiency', desc: 'Reduce bills with efficient solutions' },
];

export function Services() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="services" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full mb-6">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-blue-300 text-sm font-medium">Our Services</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            What We <span className="gradient-text">Offer</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Professional electrical installation services delivered with care. 
            We specialise in making your property safer, smarter, and more efficient.
          </p>
        </div>

        {/* Main Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 hover:border-${service.color === 'blue' ? 'blue' : 'yellow'}-500/50 transition-all duration-500 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-${service.color === 'blue' ? 'blue' : 'yellow'}-500/10 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Background gradient on hover */}
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${
                service.color === 'blue' 
                  ? 'from-blue-600/5 to-blue-800/5' 
                  : 'from-yellow-600/5 to-yellow-800/5'
              } opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${
                  service.color === 'blue' 
                    ? 'from-blue-500/20 to-blue-600/20 group-hover:from-blue-500 group-hover:to-blue-600' 
                    : 'from-yellow-500/20 to-yellow-600/20 group-hover:from-yellow-500 group-hover:to-yellow-600'
                } flex items-center justify-center mb-6 transition-all duration-300`}>
                  <service.icon className={`w-8 h-8 ${
                    service.color === 'blue' ? 'text-blue-400' : 'text-yellow-400'
                  } group-hover:text-white transition-colors duration-300`} />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        service.color === 'blue' ? 'bg-blue-500' : 'bg-yellow-500'
                      }`} />
                      <span className="text-sm text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Link */}
                <a
                  href="#contact"
                  className={`inline-flex items-center gap-2 font-semibold ${
                    service.color === 'blue' ? 'text-blue-400 hover:text-blue-300' : 'text-yellow-400 hover:text-yellow-300'
                  } transition-colors group/link`}
                >
                  Get a Quote
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Services */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 transition-all duration-1000 delay-400 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {additionalServices.map((service) => (
            <div
              key={service.name}
              className="text-center p-6 bg-slate-800/30 rounded-2xl border border-slate-700/30 hover:border-blue-500/30 transition-all duration-300 group"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-slate-700/50 to-slate-800/50 flex items-center justify-center group-hover:from-blue-600/20 group-hover:to-blue-700/20 transition-colors">
                <service.icon className="w-6 h-6 text-blue-400" />
              </div>
              <h4 className="font-semibold text-white mb-1">{service.name}</h4>
              <p className="text-xs text-gray-500">{service.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-blue-700 p-8 sm:p-12 transition-all duration-1000 delay-500 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: '32px 32px'
            }} />
          </div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                Ready to Get Started?
              </h3>
              <p className="text-blue-100">
                Contact us today for a friendly, no-obligation quote for your electrical needs.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+447340556353"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-full border border-white/30 transition-all duration-300"
              >
                <Zap className="w-5 h-5 text-yellow-400" />
                +44 7340 556353
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-3 bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-bold rounded-full shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Get Free Quote
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
