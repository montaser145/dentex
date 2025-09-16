"use client";

import React, { useState } from 'react';
import { ChevronDown, Search, ShoppingCart, Menu, X } from 'lucide-react';
import Image from 'next/image';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<null | 'lang'>(null);

  const navItems = [
    { label: 'الرئيسية', href: '/' },
    { label: 'نبذة عنا', href: '/about' },
    { label: 'خدمات', href: '/services' },
    { label: 'الرياض', href: '/riyadh' },
    { label: 'الباقات', href: '/packages' },
    { label: 'المقالات', href: '/articles' },
    { label: 'اتصل بنا', href: '/contact' }
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="w-full bg-[#033885] relative">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section */}
         <div className="flex items-center">
            <Image
              src="/صورة-واتساب-بتاريخ-1444-03-14-في-19.37 1 (1).svg"
              alt="اشعار المرسل"
              width={280}
              height={200}
              className="h-20 w-auto"
              priority
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center">
            {navItems.map((item, index) => (
              <React.Fragment key={index}>
                <a
                  href={item.href}
                  className="interactive-link text-white hover:text-blue-200 transition-colors duration-200 text-base font-medium px-4"
                  dir="rtl"
                >
                  {item.label}
                </a>
                {index < navItems.length - 1 && (
                  <span className="text-white/40 select-none">|</span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Action Buttons - Reordered from right to left: Cart, Search, Login, Language */}
          <div className="flex items-center space-x-4 space-x-reverse">
            {/* Cart Icon - First (rightmost) */}
            <button className="press-grow text-white hover:text-blue-200 transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
            </button>

            {/* Search Icon - Second */}
            <button className="press-grow text-white hover:text-blue-200 transition-colors">
              <Search className="w-5 h-5" />
            </button>

            {/* Login Button - Third */}
            <button className="press-grow bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition-colors duration-200 font-medium">
              تسجيل الدخول
            </button>

            {/* Language Selector - Fourth (leftmost) */}
            <div className="relative">
              <button 
                className="press-grow flex items-center bg-white text-[#033885] px-4 py-2 rounded-md hover:bg-gray-100 transition-colors duration-200 font-medium"
                onClick={() => setActiveDropdown(activeDropdown === 'lang' ? null : 'lang')}
              >
                <span className="mr-2">العربية</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {activeDropdown === 'lang' && (
                <div className="absolute top-full right-0 mt-2 bg-white shadow-lg rounded-md py-2 min-w-[120px] z-50">
                  <a href="#" className="interactive-link block px-4 py-2 text-gray-700 hover:bg-gray-100">العربية</a>
                  <a href="#" className="interactive-link block px-4 py-2 text-gray-700 hover:bg-gray-100">English</a>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={toggleMenu}
              className="lg:hidden text-white hover:text-blue-200 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-20 left-0 right-0 bg-[#033885] border-t border-blue-700 z-50">
            <div className="px-4 py-4">
              {navItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="interactive-link block text-white hover:text-blue-200 transition-colors duration-200 py-3 text-right border-b border-blue-700 last:border-0"
                  dir="rtl"
                  onClick={() => setIsMenuOpen(false)}
                  style={{ fontFamily: 'Cairo, sans-serif' }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;