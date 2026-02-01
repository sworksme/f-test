import { useState } from 'react';
import { Phone, Mail, Clock, Send, Zap, CheckCircle, MapPin, MessageSquare } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone',
    value: '+44 7340 556353',
    subtitle: 'Give us a call anytime',
    href: 'tel:+447340556353',
  },
  {
    icon: Mail,
    title: 'Email',
    value: 'dennison.electrics@gmail.com',
    subtitle: 'We respond quickly',
    href: 'mailto:dennison.electrics@gmail.com',
  },
  {
    icon: Clock,
    title: 'Availability',
    value: 'Flexible Hours',
    subtitle: 'We work around your schedule',
    href: null,
  },
  {
    icon: MapPin,
    title: 'Service Area',
    value: 'Local Coverage',
    subtitle: 'Serving your community',
    href: null,
  },
];

export function Contact() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create mailto link with form data
    const subject = encodeURIComponent(`Quote Request: ${formState.service || 'Electrical Services'}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\n` +
      `Email: ${formState.email}\n` +
      `Phone: ${formState.phone}\n` +
      `Service Needed: ${formState.service}\n\n` +
      `Message:\n${formState.message}`
    );
    
    // Open email client
    window.location.href = `mailto:dennison.electrics@gmail.com?subject=${subject}&body=${body}`;
    
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full mb-6">
            <MessageSquare className="w-4 h-4 text-yellow-400" />
            <span className="text-blue-300 text-sm font-medium">Get In Touch</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Request a <span className="gradient-text">Free Quote</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Ready to start your electrical project? Contact us today for a free, 
            no-obligation estimate. We're here to help with all your electrical needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className={`lg:col-span-2 transition-all duration-1000 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="space-y-6">
              {contactInfo.map((item, index) => {
                const Wrapper = item.href ? 'a' : 'div';
                const wrapperProps = item.href ? { href: item.href } : {};
                
                return (
                  <Wrapper
                    key={item.title}
                    {...wrapperProps}
                    className={`flex items-start gap-4 p-5 bg-slate-800/50 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 ${item.href ? 'cursor-pointer hover:bg-slate-800' : ''} ${
                      isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-7 h-7 text-yellow-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-lg mb-1">{item.title}</h4>
                      <p className="text-blue-400 font-medium">{item.value}</p>
                      <p className="text-sm text-gray-500">{item.subtitle}</p>
                    </div>
                  </Wrapper>
                );
              })}
            </div>

            {/* Call to Action Card */}
            <div className="mt-8 p-6 bg-gradient-to-br from-blue-600/20 to-blue-800/20 border border-blue-500/30 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-6 h-6 text-yellow-400" />
                <h4 className="text-white font-bold text-lg">Quick & Easy</h4>
              </div>
              <p className="text-gray-300 mb-6">
                Get in touch for a friendly chat about your electrical needs. 
                No pressure, just helpful advice and a free quote.
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="tel:+447340556353"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-bold rounded-full transition-all duration-300 transform hover:scale-105"
                >
                  <Phone className="w-5 h-5" />
                  Call +44 7340 556353
                </a>
                <a
                  href="mailto:dennison.electrics@gmail.com"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-full transition-all duration-300"
                >
                  <Mail className="w-5 h-5" />
                  Email Us
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`lg:col-span-3 transition-all duration-1000 delay-300 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-3xl p-8 border border-slate-700/50">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center">
                    <CheckCircle className="w-10 h-10 text-green-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Thank You!</h3>
                  <p className="text-gray-400 mb-6">
                    Your email client should open with your quote request. 
                    If it doesn't, please email us directly at <a href="mailto:dennison.electrics@gmail.com" className="text-blue-400 hover:text-blue-300">dennison.electrics@gmail.com</a>
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({ name: '', email: '', phone: '', service: '', message: '' });
                    }}
                    className="text-blue-400 hover:text-blue-300 font-semibold"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-white mb-2">Request Your Free Quote</h3>
                    <p className="text-gray-400 text-sm">Fill out the form and we'll get back to you promptly</p>
                  </div>
                  
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                        placeholder="John Smith"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                        placeholder="+44 7XXX XXXXXX"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Service Needed *
                      </label>
                      <select
                        required
                        value={formState.service}
                        onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                      >
                        <option value="">Select a service</option>
                        <option value="CCTV & Security Systems">CCTV & Security Systems</option>
                        <option value="Lighting Installation">Lighting Installation</option>
                        <option value="Power Socket Outlets">Power Socket Outlets</option>
                        <option value="Home Smart Systems">Home Smart Systems</option>
                        <option value="General Electrical Work">General Electrical Work</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Project Details
                    </label>
                    <textarea
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none"
                      placeholder="Tell us about your electrical project - what do you need done?"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-slate-900 font-bold text-lg rounded-xl shadow-lg shadow-yellow-500/30 hover:shadow-yellow-500/50 transform hover:scale-[1.02] transition-all duration-300"
                  >
                    <Send className="w-5 h-5" />
                    Send Quote Request
                  </button>

                  <p className="text-center text-sm text-gray-500">
                    We'll respond to your enquiry as quickly as possible.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
