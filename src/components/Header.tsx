"use client";

import React, { useState } from 'react';
import { IoMenu } from "react-icons/io5";

export const Header = () => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="bg-pink-500 text-white py-4 px-6 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <img src="cafe.jpg" className='w-10 h-10' alt="logo" />
        
        <IoMenu 
          className="w-8 h-8 cursor-pointer" 
          onClick={() => setIsFocused(!isFocused)}
        />
        
        <nav>
          <ul className={`flex space-x-6 ${isFocused ? "block" : "hidden"} md:flex`}>
            <li><a href="#" className="hover:text-pink-200 transition-colors">Home</a></li>
            <li><a href="#" className="hover:text-pink-200 transition-colors">Menu</a></li>
            <li><a href="#" className="hover:text-pink-200 transition-colors">About</a></li>
            <li><a href="#" className="hover:text-pink-200 transition-colors">Contact</a></li>
          </ul>
        </nav>
      </div>
    </div>
  );
};