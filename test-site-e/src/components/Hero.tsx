import { Zap, Shield, Clock, ArrowRight, Phone, CheckCircle } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://scontent.fixm4-1.fna.fbcdn.net/v/t39.30808-6/583329956_930274459505721_446068311578302160_n.jpg?stp=cp6_dst-jpegr_tt6&_nc_cat=105&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=J2BE0WHth_gQ7kNvwG3Rgiw&_nc_oc=AdkvU3aLx7klvSV5-q8dtcq8gaISu60NOWaDKT6ShK1GGyYq-mDVQLI_FBZaVurh9pw&_nc_zt=23&se=-1&_nc_ht=scontent.fixm4-1.fna&_nc_gid=_bcO3nME1a1LjDvY8kCPpg&oh=00_Afsq1GtBNyVrCRT1MOtrQr88T5bmT3w0jz1CWNymUpZC2w&oe=6983918B')`
        }}
      />
      
      {/* Dark Overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/90 to-blue-950/85" />
      
      {/* Secondary overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-950/50" />

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Electric grid pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }} />
        </div>

        {/* Floating electric sparks */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-yellow-400 rounded-full animate-spark delay-100" />
        <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-blue-400 rounded-full animate-spark delay-300" />
        <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-yellow-400 rounded-full animate-spark delay-500" />
        <div className="absolute top-1/2 right-1/4 w-2 h-2 bg-blue-400 rounded-full animate-spark delay-700" />
        <div className="absolute bottom-1/3 right-1/2 w-3 h-3 bg-yellow-400 rounded-full animate-spark delay-200" />

        {/* Glowing orbs */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-yellow-500/10 rounded-full blur-3xl animate-float delay-300" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-float delay-500" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-44 pb-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full mb-8 animate-fade-in">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-blue-300 text-sm font-medium">Professional Electrician Services</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-tight mb-6 animate-slide-up">
              Your Electrical
              <span className="block gradient-text">Installation Experts</span>
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-gray-300 max-w-xl mx-auto lg:mx-0 mb-4 animate-slide-up delay-200">
              Dennison Electrical Services are here for your electrical installation needs.
            </p>
            <p className="text-lg text-gray-400 max-w-xl mx-auto lg:mx-0 mb-8 animate-slide-up delay-300">
              Providing you with a <span className="text-yellow-400 font-semibold">friendly</span>, <span className="text-blue-400 font-semibold">reliable</span> and <span className="text-green-400 font-semibold">punctual</span> service.
            </p>

            {/* Services Quick List */}
            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto lg:mx-0 mb-8 animate-slide-up delay-400">
              {['CCTV & Security', 'Lighting', 'Power Sockets', 'Smart Systems'].map((service) => (
                <div key={service} className="flex items-center gap-2 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-sm font-medium">{service}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up delay-500">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-slate-900 font-bold text-lg rounded-full shadow-lg shadow-yellow-500/30 hover:shadow-yellow-500/50 transform hover:scale-105 transition-all duration-300"
              >
                Get Free Estimate
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="tel:+447340556353"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-800/50 hover:bg-slate-700/50 text-white font-semibold text-lg rounded-full border border-slate-700 hover:border-blue-500 transition-all duration-300"
              >
                <Phone className="w-5 h-5 text-yellow-400" />
                Call Now
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-6 mt-12 animate-slide-up delay-600">
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-2 text-yellow-400 mb-1">
                  <Shield className="w-5 h-5" />
                  <span className="text-2xl font-bold text-white">100%</span>
                </div>
                <p className="text-sm text-gray-500">Satisfaction</p>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-2 text-yellow-400 mb-1">
                  <Zap className="w-5 h-5" />
                  <span className="text-2xl font-bold text-white">Pro</span>
                </div>
                <p className="text-sm text-gray-500">Certified</p>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-2 text-yellow-400 mb-1">
                  <Clock className="w-5 h-5" />
                  <span className="text-2xl font-bold text-white">Fast</span>
                </div>
                <p className="text-sm text-gray-500">Response</p>
              </div>
            </div>
          </div>

          {/* Hero Image/Graphic */}
          <div className="relative hidden lg:block">
            <div className="relative">
              {/* Main image container */}
              <div className="w-[480px] h-[480px] mx-auto relative">
                {/* Outer glow ring */}
                <div className="absolute inset-0 rounded-2xl electric-gradient opacity-40 blur-xl animate-pulse-glow" />
                
                {/* Main image frame */}
                <div className="absolute inset-4 rounded-2xl overflow-hidden border-2 border-yellow-500/50 shadow-2xl shadow-yellow-500/20">
                  <img 
                    src="https://scontent.fixm4-1.fna.fbcdn.net/v/t39.30808-6/583329956_930274459505721_446068311578302160_n.jpg?stp=cp6_dst-jpegr_tt6&_nc_cat=105&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=J2BE0WHth_gQ7kNvwG3Rgiw&_nc_oc=AdkvU3aLx7klvSV5-q8dtcq8gaISu60NOWaDKT6ShK1GGyYq-mDVQLI_FBZaVurh9pw&_nc_zt=23&se=-1&_nc_ht=scontent.fixm4-1.fna&_nc_gid=_bcO3nME1a1LjDvY8kCPpg&oh=00_Afsq1GtBNyVrCRT1MOtrQr88T5bmT3w0jz1CWNymUpZC2w&oe=6983918B"
                    alt="Dennison Electrical Services - Professional Electrician"
                    className="w-full h-full object-cover"
                  />
                  {/* Image overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                </div>

                {/* Electric sparks around image */}
                <div className="absolute -top-4 -right-4 w-4 h-4 bg-yellow-400 rounded-full animate-spark" />
                <div className="absolute -bottom-2 -left-4 w-3 h-3 bg-blue-400 rounded-full animate-spark delay-300" />
                <div className="absolute top-1/2 -left-6 w-2 h-2 bg-yellow-400 rounded-full animate-spark delay-500" />
                <div className="absolute top-1/4 -right-6 w-3 h-3 bg-blue-400 rounded-full animate-spark delay-200" />

                {/* Floating service badges */}
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full px-4 py-2 bg-slate-800/90 backdrop-blur border border-blue-500/50 rounded-full shadow-lg animate-float">
                  <span className="text-sm font-semibold text-blue-400">CCTV & Security</span>
                </div>
                <div className="absolute top-1/2 -left-4 -translate-x-full -translate-y-1/2 px-4 py-2 bg-slate-800/90 backdrop-blur border border-yellow-500/50 rounded-full shadow-lg animate-float delay-200">
                  <span className="text-sm font-semibold text-yellow-400">Smart Home</span>
                </div>
                <div className="absolute top-1/2 -right-4 translate-x-full -translate-y-1/2 px-4 py-2 bg-slate-800/90 backdrop-blur border border-green-500/50 rounded-full shadow-lg animate-float delay-400">
                  <span className="text-sm font-semibold text-green-400">Reliable</span>
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 translate-y-full px-4 py-2 bg-slate-800/90 backdrop-blur border border-blue-400/50 rounded-full shadow-lg animate-float delay-300">
                  <span className="text-sm font-semibold text-blue-300">Professional</span>
                </div>

                {/* Zap icon overlay */}
                <div className="absolute bottom-8 right-8 bg-yellow-500 p-3 rounded-full shadow-lg shadow-yellow-500/50 animate-pulse-glow">
                  <Zap className="w-6 h-6 text-slate-900" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg className="w-full h-24 fill-slate-900" viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path d="M0,50 C360,100 1080,0 1440,50 L1440,100 L0,100 Z" />
        </svg>
      </div>
    </section>
  );
}
