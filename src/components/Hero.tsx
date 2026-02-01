
import React from 'react';

interface HeroProps {
  onBook: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBook }) => {
  return (
    <div className="relative min-h-[80vh] flex items-center overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-32 h-32 bg-pink-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-64 h-64 bg-pink-200 rounded-full blur-3xl"></div>
          <div className="grid grid-cols-12 h-full w-full opacity-20">
             {Array.from({ length: 48 }).map((_, i) => (
                <div key={i} className="border border-pink-200 h-24 w-full"></div>
             ))}
          </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left space-y-6">
            <h1 className="text-5xl md:text-7xl font-cherry text-pink-500 leading-tight">
              Welcome to <br /> 
              <span className="text-pink-600 italic">Cafe de Lolita</span>
            </h1>
            <p className="text-xl text-gray-600 font-medium max-w-lg mx-auto md:mx-0">
              Step into a world of magic, anime, and sweetness. Our maids are waiting to serve you with love and "Moe Moe Kyun"!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button 
                onClick={onBook}
                className="bg-pink-500 text-white px-10 py-4 rounded-full text-xl font-bold hover:bg-pink-600 transition-all shadow-xl hover:shadow-pink-200/50 hover:-translate-y-1"
              >
                Book Your Experience
              </button>
              <button className="bg-white text-pink-500 border-2 border-pink-500 px-10 py-4 rounded-full text-xl font-bold hover:bg-pink-50 transition-all">
                View Menu
              </button>
            </div>
          </div>

          <div className="relative flex justify-center items-center">
            <div className="relative w-80 h-80 md:w-[450px] md:h-[450px] float-animation">
               <div className="absolute inset-0 bg-pink-100 rounded-full shadow-inner border-4 border-white"></div>
               <img 
                 src="https://picsum.photos/seed/maid_hero/600/600" 
                 alt="Cafe de Lolita Logo Placeholder" 
                 className="relative z-10 w-full h-full object-cover rounded-full border-8 border-pink-200 p-2 shadow-2xl"
               />
               {/* Decorative floating elements */}
               <div className="absolute -top-4 -right-4 w-16 h-16 bg-white rounded-full flex items-center justify-center text-3xl shadow-lg border border-pink-100">🍓</div>
               <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-white rounded-full flex items-center justify-center text-4xl shadow-lg border border-pink-100">🍦</div>
               <div className="absolute top-1/2 -left-8 w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl shadow-lg border border-pink-100">🎀</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
