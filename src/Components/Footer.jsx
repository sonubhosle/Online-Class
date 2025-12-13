import React from 'react';
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin, ChevronRight, GraduationCap } from 'lucide-react';

const Footer = () => {
  const XIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0" className="w-4 h-4 text-white fill-white">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" fill="currentColor"></path>
    </svg>
  );

  return (
    <footer className="text-white font-sans">
      {/* Top Section: Cyan Background */}
      <div className="bg-[#29C5F6] pt-16 pb-8">
        <div className="max-w-350 mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-4">
            
            {/* Column 1: Brand & Contact */}
            <div className="lg:pr-4">
              <div className="flex flex-col mb-6">
                  <a href="#" className="block shrink-0" onClick={() => handleNavClick('Home')}>
            <img 
              src="https://www.completemyonlineclass.com/wp-content/uploads/2024/08/6-removebg-preview-768x257.webp" 
              alt="Complete My Online Class" 
              className="h-12 md:h-16 w-auto object-contain  rounded px-2"
            />
          </a>
              </div>
              <p className="text-white mb-6 text-[13px] leading-relaxed font-medium">
                Our skilled tutors at Complete My Online Class provide in-depth knowledge and comprehensive academic solutions, ensuring students' success.
              </p>
              <h4 className="font-extrabold mb-4 text-lg">Get In Touch</h4>
              <ul className="space-y-4 text-white text-[13px] font-medium">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="mt-0.5 shrink-0 fill-current" />
                  <span>65 NE 59th St #2, Miami, FL 33137, USA</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="fill-current" />
                  <span>info@completemyonlineclass.com</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="bg-white rounded-full p-0.5 text-[#29C5F6]">
                      <Phone size={14} fill="currentColor" />
                  </div>
                  <span>Hours : 4:00AM - 11:00PM</span>
                </li>
              </ul>
              <div className="flex gap-3 mt-6">
                <a href="#" className="bg-[#1e293b] w-8 h-8 flex items-center justify-center rounded hover:bg-black transition-colors"><Facebook size={16} fill="white" className="text-white" /></a>
                <a href="#" className="bg-[#1e293b] w-8 h-8 flex items-center justify-center rounded hover:bg-black transition-colors"><Instagram size={16} /></a>
                <a href="#" className="bg-[#1e293b] w-8 h-8 flex items-center justify-center rounded hover:bg-black transition-colors"><XIcon /></a>
                <a href="#" className="bg-[#1e293b] w-8 h-8 flex items-center justify-center rounded hover:bg-black transition-colors"><Linkedin size={16} fill="white" className="text-white" /></a>
                <a href="#" className="bg-[#1e293b] w-8 h-8 flex items-center justify-center rounded hover:bg-black transition-colors"><Youtube size={16} fill="white" className="text-white" /></a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="font-extrabold mb-6 text-lg">Quick Links</h4>
              <ul className="space-y-2.5">
                {[
                  "Home", "About Us", "What We Offer", "FAQ", "Pricing", "Blog", 
                  "Library", "Assignment", "Trigonometry", "Do My Homework", 
                  "Enroll Now", "Terms & Conditions"
                ].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:underline flex items-center gap-2 text-[13px] font-medium">
                      <ChevronRight size={14} strokeWidth={3} /> {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Services 1 */}
            <div>
              <ul className="space-y-2.5 mt-0 lg:mt-12">
                {[
                  "Accounting Assignment Help", "Accounting Homework Help", "Algebra Quiz Help", 
                  "Algebra Class Help", "Biology Homework Help", "Biology Exam Help", 
                  "Business Law Essay Help", "Business Law Class Help", "Chemistry Assignment Help", 
                  "Chemistry Discussion Help", "Physics Discussion Help", "Physics Homework Help", 
                  "Economics Essay Help", "Economics Homework Help", "Statistics Homework Help", 
                  "Statistics Assignment Help"
                ].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:underline flex items-center gap-2 text-[13px] font-medium">
                      <ChevronRight size={14} strokeWidth={3} /> {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Services 2 */}
            <div>
              <ul className="space-y-2.5 mt-0 lg:mt-12">
                {[
                  "Management Assignemnt Help", "Management Discussion Help", "History Assignment Help", 
                  "History Essay Help", "Sociology Discussion Help", "Sociology Assignment Help", 
                  "Philosophy Exam Help", "Philosophy Homework Help", "Spanish Exam Help", 
                  "Spanish Essay Help", "Criminal Justice Assignment Help", "Criminal Justice Homework Help",
                  "Operation Management Essay Help", "Operation Management Exam Help"
                ].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:underline flex items-center gap-2 text-[13px] font-medium">
                      <ChevronRight size={14} strokeWidth={3} /> {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

             {/* Column 5: Services 3 */}
             <div>
              <ul className="space-y-2.5 mt-0 lg:mt-12">
                {[
                  "Engineering Assignment Help", "Engineering Homework Help", "Calculus Discussion Help",
                  "Calculus Exam Help", "Communication Essay Help", "Communication Homework Help",
                  "Psychology Essay Help", "Psychology Exam Help", "Marketing Discussion Help",
                  "Marketing Class Help", "Political Science Assignment Help", "Science Homework Help"
                ].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:underline flex items-center gap-2 text-[13px] font-medium">
                      <ChevronRight size={14} strokeWidth={3} /> {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Section: Black Background */}
      <div className="bg-black py-4 border-t border-black">
         <div className="max-w-350 mx-auto px-6 text-center">
            <p className="text-gray-300 text-[11px] leading-relaxed mb-4 max-w-6xl mx-auto font-medium tracking-wide">
              Disclaimer: The Services provided by Complete My Online Class help can only be used for reference purposes. Complete My Online Class help assists the buyer by providing a guideline, and the product provided is intended for research or study purposes.
            </p>
          
         </div>
      </div>
        <p className="text-white py-5 text-center bg-[#17C1F2] text-xs font-bold">
              Copyright © 2024-2026 – Complete My Online Class | All rights reserved
            </p>
    </footer>
  );
};

export default Footer;