import { Award, Users, Clock, CheckCircle, Zap, Heart, Shield, ThumbsUp } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const values = [
  { icon: Heart, title: 'Friendly', description: 'Approachable service with a smile' },
  { icon: Shield, title: 'Reliable', description: 'Dependable work you can count on' },
  { icon: Clock, title: 'Punctual', description: 'Always on time, every time' },
  { icon: ThumbsUp, title: 'Quality', description: 'Excellence in every installation' },
];

const features = [
  'Fully Qualified Electrician',
  'Competitive Pricing',
  'Clean & Tidy Workmanship',
  'Free Quotes Provided',
  'All Work Guaranteed',
  'Friendly & Professional',
];

export function About() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="about" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(45deg, #3b82f6 25%, transparent 25%),
                            linear-gradient(-45deg, #3b82f6 25%, transparent 25%),
                            linear-gradient(45deg, transparent 75%, #3b82f6 75%),
                            linear-gradient(-45deg, transparent 75%, #3b82f6 75%)`,
          backgroundSize: '60px 60px',
          backgroundPosition: '0 0, 0 30px, 30px -30px, -30px 0px'
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className={`transition-all duration-1000 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full mb-6">
              <Award className="w-4 h-4 text-yellow-400" />
              <span className="text-blue-300 text-sm font-medium">About Dennison Electrical</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
              Your Local <span className="gradient-text">Trusted Electrician</span>
            </h2>

            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              <span className="text-white font-semibold">Dennison Electrical Services</span> are here for your electrical installation needs. 
              We take pride in delivering exceptional service with a personal touch that larger companies simply can't match.
            </p>

            <p className="text-gray-400 mb-8 leading-relaxed">
              We believe in providing you with a <span className="text-yellow-400 font-medium">friendly</span>, <span className="text-blue-400 font-medium">reliable</span> and <span className="text-green-400 font-medium">punctual</span> service. 
              Whether you need CCTV installation, lighting solutions, power outlets, or smart home systems, 
              we're committed to delivering quality work that exceeds your expectations.
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div 
                  key={feature}
                  className={`flex items-center gap-3 transition-all duration-500 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300 text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold rounded-full shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transform hover:scale-105 transition-all duration-300"
            >
              <Zap className="w-5 h-5" />
              Get in Touch
            </a>
          </div>

          {/* Right Content - Values & Promise */}
          <div className={`transition-all duration-1000 delay-300 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="relative">
              {/* Main card */}
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700/50 p-8">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />
                
                {/* Values heading */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Our Promise to You</h3>
                  <p className="text-gray-400">The values that drive everything we do</p>
                </div>
                
                {/* Values grid */}
                <div className="grid grid-cols-2 gap-6">
                  {values.map((value, index) => (
                    <div
                      key={value.title}
                      className={`text-center p-6 bg-slate-800/50 rounded-2xl border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:-translate-y-1 ${
                        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                      }`}
                      style={{ transitionDelay: `${400 + index * 100}ms` }}
                    >
                      <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 flex items-center justify-center">
                        <value.icon className="w-6 h-6 text-yellow-400" />
                      </div>
                      <div className="text-lg font-bold text-white mb-1">{value.title}</div>
                      <div className="text-xs text-gray-400">{value.description}</div>
                    </div>
                  ))}
                </div>

                {/* Contact badge */}
                <div className="mt-8 flex items-center justify-center gap-4 p-4 bg-gradient-to-r from-blue-600/20 to-yellow-500/20 rounded-2xl border border-blue-500/30">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                      <Zap className="w-7 h-7 text-yellow-400" />
                    </div>
                    <div className="text-left">
                      <div className="text-white font-bold">Free Quotes</div>
                      <div className="text-sm text-gray-400">No obligation estimates</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 px-6 py-3 bg-yellow-500 rounded-2xl shadow-xl shadow-yellow-500/30 animate-float">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-slate-900" />
                  <span className="font-bold text-slate-900">Trusted Local Pro</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
