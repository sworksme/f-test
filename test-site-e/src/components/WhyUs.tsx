import { Star, Clock, Shield, Smile, Phone, Zap, Award } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const reasons = [
  {
    icon: Smile,
    title: 'Friendly Service',
    description: 'We believe in approachable, personable service. No jargon, just clear communication and genuine care for your needs.',
    color: 'yellow',
  },
  {
    icon: Shield,
    title: 'Reliable Work',
    description: 'When we say we\'ll do something, we do it. Dependable service you can count on, with quality workmanship guaranteed.',
    color: 'blue',
  },
  {
    icon: Clock,
    title: 'Always Punctual',
    description: 'Your time is valuable. We arrive when we say we will and complete work within agreed timeframes.',
    color: 'green',
  },
  {
    icon: Award,
    title: 'Quality First',
    description: 'We use only quality materials and follow best practices to ensure your electrical installation lasts.',
    color: 'blue',
  },
];

const testimonials = [
  {
    name: 'Sarah M.',
    text: 'Excellent service! Very professional and tidy. Would definitely recommend Dennison Electrical.',
    rating: 5,
  },
  {
    name: 'James T.',
    text: 'Great work on our CCTV installation. Friendly, reliable and reasonably priced.',
    rating: 5,
  },
  {
    name: 'Emma R.',
    text: 'Punctual, professional and did a brilliant job with our smart lighting. Highly recommend!',
    rating: 5,
  },
];

export function WhyUs() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="why-us" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl -translate-x-1/2" />
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-yellow-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full mb-6">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="text-blue-300 text-sm font-medium">Why Choose Us</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Why Customers <span className="gradient-text">Trust Us</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We're committed to providing a friendly, reliable and punctual service. 
            Here's what sets Dennison Electrical Services apart.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className={`group text-center p-8 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:border-${reason.color}-500/50 transition-all duration-500 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-${reason.color}-500/10 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${
                reason.color === 'yellow' ? 'from-yellow-500/20 to-yellow-600/20' :
                reason.color === 'green' ? 'from-green-500/20 to-green-600/20' :
                'from-blue-500/20 to-blue-600/20'
              } flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                <reason.icon className={`w-8 h-8 ${
                  reason.color === 'yellow' ? 'text-yellow-400' :
                  reason.color === 'green' ? 'text-green-400' :
                  'text-blue-400'
                }`} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{reason.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className={`transition-all duration-1000 delay-300 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-2xl font-bold text-white text-center mb-8">What Our Customers Say</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className={`p-6 bg-slate-800/30 rounded-2xl border border-slate-700/30 hover:border-blue-500/30 transition-all duration-300 ${
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${400 + index * 100}ms` }}
              >
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                
                {/* Quote */}
                <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                
                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <span className="font-semibold text-white">{testimonial.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-500 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 p-8 bg-gradient-to-r from-blue-600/20 to-yellow-600/20 rounded-3xl border border-blue-500/30">
            <div className="text-center sm:text-left">
              <h4 className="text-2xl font-bold text-white mb-2">Ready to Get Started?</h4>
              <p className="text-gray-400">Contact us today for a free, no-obligation quote.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="tel:+447340556353"
                className="inline-flex items-center gap-2 px-6 py-3 bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-bold rounded-full transition-all duration-300 transform hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-full border border-slate-600 transition-all duration-300"
              >
                <Zap className="w-5 h-5 text-yellow-400" />
                Get Quote
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
