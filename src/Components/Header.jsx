import React, { useState } from 'react';
import { Menu, X, Phone, Mail, ChevronDown } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileLibraryOpen, setIsMobileLibraryOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');

  const handleNavClick = (tab) => {
    setActiveTab(tab);
    if (tab !== 'Library') {
      setIsMenuOpen(false);
    }
  };

  // Helper for Desktop Link Styles
  const getDesktopLinkStyle = (name) => {
    const baseStyle = "relative py-1 transition-colors cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:bg-orange-400 after:transition-all after:duration-300";
    const activeStyle = activeTab === name 
      ? "text-white after:w-full" 
      : " after:w-0 hover:after:w-full";
    
    return `${baseStyle} ${activeStyle}`;
  };

  // Helper for Mobile Link Styles
  const getMobileLinkStyle = (name) => {
    const baseStyle = "block py-3 border-b border-teal-600 text-lg transition-colors px-3 rounded";
    const activeStyle = activeTab === name 
      ? "bg-orange-400 text-white border-transparent font-medium" 
      : "hover:text-cyan-200";
    
    return `${baseStyle} ${activeStyle}`;
  };

  return (
    <header className="w-full sticky top-0 z-100">
      {/* Top Black Bar */}
      <div className="bg-black text-white py-2 px-5 text-xs md:text-sm flex justify-between items-center">
        <div className="flex text-left flex-col  ">
          <span className="text-yellow-400 ">★★★★★</span>
          <span className='text-lg '>5 Star Rating</span>
        </div>
        <div className="hidden text-xl md:block font-medium">
          Sign Up Today and Get a Free Class During Your First Week! 📢
        </div>
        <div className="flex text-left flex-col">
          <span className="text-yellow-400">★★★★★</span>
          <span className='text-lg'>5 Star Rating</span>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="bg-[#17c1f2] text-white shadow-lg relative z-50">
        <div className=" px-5 py-1 flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="block shrink-0" onClick={() => handleNavClick('Home')}>
            <img 
              src="https://www.completemyonlineclass.com/wp-content/uploads/2024/08/6-removebg-preview-768x257.webp" 
              alt="Complete My Online Class" 
              className="h-12 md:h-16 w-auto object-contain  rounded px-2"
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 text-[16px]  tracking-wide">
            <a href="#" onClick={() => handleNavClick('Home')} className={getDesktopLinkStyle('Home')}>Home</a>
            <a href="#" onClick={() => handleNavClick('About')} className={getDesktopLinkStyle('About')}>About</a>
            <a href="#" onClick={() => handleNavClick('What We Offer')} className={getDesktopLinkStyle('What We Offer')}>What We Offer</a>
            <a href="#" onClick={() => handleNavClick('FAQ')} className={getDesktopLinkStyle('FAQ')}>FAQ</a>
            <a href="#" onClick={() => handleNavClick('Pricing')} className={getDesktopLinkStyle('Pricing')}>Pricing</a>
            
            {/* Library Dropdown */}
            <div className="relative group cursor-pointer h-full py-2" onClick={() => handleNavClick('Library')}>
              <span className={`flex items-center gap-1 ${getDesktopLinkStyle('Library')}`}>Library ▾</span>
              
              <div className="absolute top-full -left-4 w-[400px] bg-white text-slate-700 shadow-xl rounded-b-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 z-50 ">
                 <div className="grid grid-cols-2  text-sm font-normal">
                    <div className="flex flex-col">
                       <a href="#" className="text-sm font-medium hover:text-white hover:bg-orange-400 transition ease-in duration-300 px-4 py-2 block">Economics</a>
                       <a href="#" className="text-sm font-medium hover:text-white hover:bg-orange-400 transition ease-in duration-300 px-4 py-2  block">History</a>
                       <a href="#" className="text-sm font-medium hover:text-white hover:bg-orange-400 transition ease-in duration-300 px-4 py-2  block">Marketing</a>
                       <a href="#" className="text-sm font-medium hover:text-white hover:bg-orange-400 transition ease-in duration-300 px-4 py-2  block">Philosophy</a>
                       <a href="#" className="text-sm font-medium hover:text-white hover:bg-orange-400 transition ease-in duration-300 px-4 py-2  block">Political Science</a>
                       <a href="#" className="text-sm font-medium hover:text-white hover:bg-orange-400 transition ease-in duration-300 px-4 py-2  block">Science</a>
                       <a href="#" className="text-sm font-medium hover:text-white hover:bg-orange-400 transition ease-in duration-300 px-4 py-2 block">Spanish</a>
                    </div>
                    <div className="flex flex-col">
                       <a href="#" className="text-sm font-medium hover:text-white hover:bg-orange-400 transition ease-in duration-300 px-4 py-2  block">Statistics</a>
                       <a href="#" className="text-sm font-medium hover:text-white hover:bg-orange-400 transition ease-in duration-300 px-4 py-2  block">Management</a>
                       <a href="#" className="text-sm font-medium hover:text-white hover:bg-orange-400 transition ease-in duration-300 px-4 py-2  block">Operation Management</a>
                       <a href="#" className="text-sm font-medium hover:text-white hover:bg-orange-400 transition ease-in duration-300 px-4 py-2  block">Physics</a>
                       <a href="#" className="text-sm font-medium hover:text-white hover:bg-orange-400 transition ease-in duration-300 px-4 py-2  block">Psychology</a>
                       <a href="#" className="text-sm font-medium hover:text-white hover:bg-orange-400 transition ease-in duration-300 px-4 py-2  block">Sociology</a>
                    </div>
                 </div>
              </div>
            </div>

            <a href="#" onClick={() => handleNavClick('Blog')} className={getDesktopLinkStyle('Blog')}>Blog</a>
            <a href="#" onClick={() => handleNavClick('Contact')} className={getDesktopLinkStyle('Contact')}>Contact</a>
            <a href="#" onClick={() => handleNavClick('Enroll Now')} className={getDesktopLinkStyle('Enroll Now')}>Enroll Now</a>
      
          </nav>
   
          {/* Mobile Menu Toggle */}
         <div className="flex items-center gap-4">
            <button 
            className="lg:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
             <button className="bg-orange-400 text-white px-6 py-2.5 rounded   shadow-md">
              Get A Quote
            </button>
         </div>
        </div>

        {/* Mobile Dropdown with Smooth Transition (Absolute Overlay) */}
        <div className={`lg:hidden absolute top-full left-0 w-full bg-teal-700 border-t border-teal-600 shadow-xl overflow-hidden transition-all duration-500 ease-in-out z-50 ${isMenuOpen ? 'max-h-[90vh] opacity-100' : 'max-h-0 opacity-0'}`}>
          <nav className="flex flex-col p-5 gap-2 overflow-y-auto max-h-[85vh]">
            <a href="#" onClick={() => handleNavClick('Home')} className={getMobileLinkStyle('Home')}>Home</a>
            <a href="#" onClick={() => handleNavClick('About')} className={getMobileLinkStyle('About')}>About</a>
            <a href="#" onClick={() => handleNavClick('What We Offer')} className={getMobileLinkStyle('What We Offer')}>What We Offer</a>
            <a href="#" onClick={() => handleNavClick('FAQ')} className={getMobileLinkStyle('FAQ')}>FAQ</a>
            <a href="#" onClick={() => handleNavClick('Pricing')} className={getMobileLinkStyle('Pricing')}>Pricing</a>
            
            {/* Mobile Library Accordion */}
            <div className="border-b border-teal-600">
              <button 
                onClick={() => {
                  setIsMobileLibraryOpen(!isMobileLibraryOpen);
                  handleNavClick('Library');
                }}
                className={`flex justify-between items-center w-full py-3 hover:text-cyan-200 focus:outline-none text-lg px-3 rounded transition-colors ${activeTab === 'Library' ? 'bg-orange-400 text-white font-medium' : ''}`}
              >
                <span>Library</span>
                <ChevronDown size={18} className={`transition-transform duration-300 ${isMobileLibraryOpen ? 'rotate-180' : ''}`} />
              </button>
              <div className={`bg-teal-800/50 rounded overflow-hidden transition-all duration-300 ${isMobileLibraryOpen ? 'max-h-[800px] py-2 mb-2' : 'max-h-0'}`}>
                <div className="grid grid-cols-1 gap-2 px-4 text-base text-teal-100">
                  <a href="#" className="block py-2 hover:text-white">Economics</a>
                  <a href="#" className="block py-2 hover:text-white">History</a>
                  <a href="#" className="block py-2 hover:text-white">Marketing</a>
                  <a href="#" className="block py-2 hover:text-white">Philosophy</a>
                  <a href="#" className="block py-2 hover:text-white">Political Science</a>
                  <a href="#" className="block py-2 hover:text-white">Science</a>
                  <a href="#" className="block py-2 hover:text-white">Spanish</a>
                  <a href="#" className="block py-2 hover:text-white">Statistics</a>
                  <a href="#" className="block py-2 hover:text-white">Management</a>
                  <a href="#" className="block py-2 hover:text-white">Operation Management</a>
                  <a href="#" className="block py-2 hover:text-white">Physics</a>
                  <a href="#" className="block py-2 hover:text-white">Psychology</a>
                  <a href="#" className="block py-2 hover:text-white">Sociology</a>
                </div>
              </div>
            </div>

            <a href="#" onClick={() => handleNavClick('Blog')} className={getMobileLinkStyle('Blog')}>Blog</a>
            <a href="#" onClick={() => handleNavClick('Contact')} className={getMobileLinkStyle('Contact')}>Contact</a>
            <a href="#" onClick={() => handleNavClick('Enroll Now')} className={getMobileLinkStyle('Enroll Now')}>Enroll Now</a>
            
            <button className="bg-secondary hover:bg-orange-700 text-white py-4 rounded font-bold w-full mt-4 text-lg shadow-md">
              Get A Quote
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;