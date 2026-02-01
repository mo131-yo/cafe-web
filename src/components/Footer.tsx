
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-pink-50 pt-20 pb-10 border-t-4 border-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center text-white font-cherry">L</div>
              <span className="text-2xl font-pacifico text-pink-600">Cafe de Lolita</span>
            </div>
            <p className="text-gray-600 italic">
              Spreading joy and sweetness through the art of maid service since 2024.
            </p>
            <div className="flex space-x-4">
              <span className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm cursor-pointer hover:bg-pink-500 hover:text-white transition-colors">📱</span>
              <span className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm cursor-pointer hover:bg-pink-500 hover:text-white transition-colors">📸</span>
              <span className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm cursor-pointer hover:bg-pink-500 hover:text-white transition-colors">🐦</span>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-gray-800 mb-6 uppercase tracking-widest">Opening Hours</h4>
            <ul className="space-y-4 text-gray-600">
              <li className="flex justify-between">
                <span>Mon - Fri</span>
                <span>12:00 - 22:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sat - Sun</span>
                <span>10:00 - 00:00</span>
              </li>
              <li className="text-pink-500 font-bold">Closed on Public Holidays</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-gray-800 mb-6 uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-4 text-gray-600">
              <li><a href="#" className="hover:text-pink-500 transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">Menu</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">Maids</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">Reservations</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-gray-800 mb-6 uppercase tracking-widest">Location</h4>
            <p className="text-gray-600 leading-relaxed">
              123 Sakura Avenue,<br />
              Anime District, Harajuku<br />
              Tokyo, Japan
            </p>
            <p className="mt-4 text-pink-600 font-bold">info@cafedelolita.com</p>
          </div>
        </div>
        
        <div className="border-t border-pink-100 pt-8 text-center text-gray-400 text-sm">
          <p>© 2024 Cafe de Lolita. All rights reserved. Moe Moe Kyun! ✨</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
