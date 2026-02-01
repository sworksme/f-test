import { useState } from 'react';
import { Camera, X, ChevronLeft, ChevronRight, Zap, Sparkles } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const galleryImages = [
  // Your actual project images
  {
    src: 'https://scontent.fixm4-1.fna.fbcdn.net/v/t39.30808-6/474103352_691845750015261_6666950642388962934_n.jpg?stp=c390.0.640.640a_dst-jpg_s206x206_tt6&_nc_cat=101&ccb=1-7&_nc_sid=50ad20&_nc_ohc=vjU8U56PPnUQ7kNvwGO9G0G&_nc_oc=AdmO-nV09gnDZFYZht62MRmAT2TGOGAWDpLz19KCJuTs-YpJw9NgBSJBC8wnPysS_lQ&_nc_zt=23&_nc_ht=scontent.fixm4-1.fna&_nc_gid=Za6TvDqh1_R3RLsNKCnOkw&oh=00_AfuPuG6cv62BLUaUrIuXvuoxSLRMNt5Z6tTUQzjLFVJPfw&oe=6983C85D',
    title: 'Professional Installation',
    category: 'Electrical Work',
  },
  {
    src: 'https://scontent.fixm4-3.fna.fbcdn.net/v/t39.30808-6/474550487_632394159251872_8158125643173320741_n.jpg?stp=c563.0.922.922a_dst-jpg_s206x206_tt6&_nc_cat=100&ccb=1-7&_nc_sid=50ad20&_nc_ohc=atIFvzw14YkQ7kNvwHQWVRc&_nc_oc=AdluxcIVSoYkYUWlljr9XQIam_BNsm5R_GgmfafhwAiN6Op1t_NXf4LbUjOVHuw86-M&_nc_zt=23&_nc_ht=scontent.fixm4-3.fna&_nc_gid=s2ZErOiwJdZtjmzR9YkVLA&oh=00_AfuTn3diUQywptzycCKrdDcfmDhJo5wsauL5FSQWVlq4lg&oe=6983F3AD',
    title: 'Quality Workmanship',
    category: 'Precision Work',
  },
  {
    src: 'https://scontent.fixm4-2.fna.fbcdn.net/v/t39.30808-6/474188696_631860669305221_6634429077313187461_n.jpg?stp=c0.372.922.922a_dst-jpg_s206x206_tt6&_nc_cat=109&ccb=1-7&_nc_sid=50ad20&_nc_ohc=SCzTChbb-Y4Q7kNvwGAmdqR&_nc_oc=AdmNA5UragwmAnpMnQqJWg_I3Oq7l6cxX0PnOlXgVyJqZ8SY_PRQx1wxfDKq9dg2O4c&_nc_zt=23&_nc_ht=scontent.fixm4-2.fna&_nc_gid=Wd7vztE23lL0B2DLLjiWVw&oh=00_Afv5dokO4dFM9hhsAPC1kokNhuR-nAHqiFI7OM0pN60Niw&oe=6983E87C',
    title: 'Expert Solutions',
    category: 'Electrical Services',
  },
  // Electrical work context images
  {
    src: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80',
    title: 'Electrical Panel Upgrades',
    category: 'Panel Installation',
  },
  {
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    title: 'Professional Wiring',
    category: 'Wiring Services',
  },
  {
    src: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=800&q=80',
    title: 'Smart Home Systems',
    category: 'Home Automation',
  },
  {
    src: 'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?w=800&q=80',
    title: 'CCTV Installation',
    category: 'Security Systems',
  },
  {
    src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    title: 'Commercial Electrical',
    category: 'Commercial Services',
  },
];

export default function Gallery() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const goToPrevious = () => {
    setSelectedImage((prev) =>
      prev === 0 ? galleryImages.length - 1 : (prev ?? 0) - 1
    );
  };

  const goToNext = () => {
    setSelectedImage((prev) =>
      prev === galleryImages.length - 1 ? 0 : (prev ?? 0) + 1
    );
  };

  return (
    <section id="gallery" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        ></div>
      </div>

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/20 rounded-full px-4 py-2 mb-6">
            <Camera className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-400 text-sm font-medium">Our Work</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Project{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-200">
              Gallery
            </span>
          </h2>
          
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Take a look at some of our recent electrical installation projects.
            Quality workmanship you can trust.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`group relative cursor-pointer transition-all duration-700 ${
                isInView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
              onClick={() => openLightbox(index)}
            >
              {/* Image Container */}
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-800">
                {/* Image */}
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                
                {/* Electric Border Effect */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-yellow-400/50 transition-all duration-500"></div>
                
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[0_0_30px_rgba(234,179,8,0.3)]"></div>
                
                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="inline-flex items-center gap-1 text-yellow-400 text-sm font-medium mb-2">
                      <Zap className="w-3 h-3" />
                      {image.category}
                    </span>
                    <h3 className="text-xl font-bold text-white mb-2">{image.title}</h3>
                    
                    {/* View Button */}
                    <div className="flex items-center gap-2 text-white/80 text-sm opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                      <span>Click to view</span>
                      <Sparkles className="w-4 h-4 text-yellow-400" />
                    </div>
                  </div>
                </div>
                
                {/* Corner Accent */}
                <div className="absolute top-4 right-4 w-10 h-10 bg-yellow-400/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-75 group-hover:scale-100">
                  <Camera className="w-5 h-5 text-yellow-400" />
                </div>
              </div>
              
              {/* Bottom Glow Bar */}
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-500 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-4 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center">
              <Camera className="w-6 h-6 text-slate-900" />
            </div>
            <div className="text-left">
              <p className="text-white font-semibold">Want to see more of our work?</p>
              <p className="text-slate-400 text-sm">Follow us on social media for updates</p>
            </div>
            <a
              href="https://www.facebook.com/profile.php?id=61573466498498"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-semibold px-6 py-3 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-yellow-400/25"
            >
              Follow Us
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-12 h-12 bg-slate-800 hover:bg-slate-700 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110 z-50"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Buttons */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToPrevious();
            }}
            className="absolute left-4 md:left-8 w-12 h-12 bg-slate-800/80 hover:bg-yellow-400 rounded-full flex items-center justify-center text-white hover:text-slate-900 transition-all duration-300 hover:scale-110 z-50"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            className="absolute right-4 md:right-8 w-12 h-12 bg-slate-800/80 hover:bg-yellow-400 rounded-full flex items-center justify-center text-white hover:text-slate-900 transition-all duration-300 hover:scale-110 z-50"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Image Container */}
          <div 
            className="relative max-w-4xl w-full max-h-[80vh] rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].title}
              className="w-full h-full object-contain"
            />
            
            {/* Image Info */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent p-6">
              <span className="inline-flex items-center gap-1 text-yellow-400 text-sm font-medium mb-1">
                <Zap className="w-3 h-3" />
                {galleryImages[selectedImage].category}
              </span>
              <h3 className="text-2xl font-bold text-white">
                {galleryImages[selectedImage].title}
              </h3>
            </div>

            {/* Electric Border */}
            <div className="absolute inset-0 rounded-2xl border-2 border-yellow-400/30 pointer-events-none"></div>
          </div>

          {/* Image Counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage(index);
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === selectedImage
                    ? 'bg-yellow-400 w-8'
                    : 'bg-slate-600 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
