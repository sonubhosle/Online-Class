import React, { useState } from 'react';
import { ArrowRight, CheckCircle, ChevronDown } from 'lucide-react';

const Hero = () => {
  const [isSubjectOpen, setIsSubjectOpen] = useState(false);
  const [subject, setSubject] = useState("");

  const subjects = ["Accounting", "Algebra", "Biology", "Chemistry", "History"];

  return (
    <div className="relative bg-slate-900 min-h-150 lg:h-175 w-full flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://www.completemyonlineclass.com/wp-content/uploads/2024/11/banner.jpg" 
          alt="Student studying" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-linear-to-r from-slate-900 via-slate-900/20 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 w-full relative z-10 grid lg:grid-cols-2 gap-12 py-12">
        
        {/* Left Content */}
        <div className="text-white space-y-6 pt-10">
          <div className="inline-block bg-teal-800/80 px-4 py-1 rounded-full text-teal-200 font-semibold text-sm mb-2 border border-teal-600">
            100% Secure 
          </div>
          <h1 className="text-4xl  font-bold leading-tight">
            Experienced Personnel For Your <span className="text-primary">Helps</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-xl">
            We have Experts available for your studies. We will be there to help you in completing your homework in the online class.
          </p>
          
          <div className="flex gap-4 pt-4">
            <button className="bg-orange-400 text-white px-8 py-3 rounded font-bold  flex items-center gap-2 shadow-lg ">
              Learn More <ArrowRight size={20} />
            </button>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="flex justify-center lg:justify-end">
          <div className="bg-[#17c3f23f] backdrop-blur-md border border-white/20 rounded-lg w-full lg:max-w-md shadow-2xl">
        
            <form className="p-4 space-y-3">
              <div>
                <label className="block text-white text-xs mb-1 uppercase font-semibold tracking-wider">Name</label>
                <input type="text" placeholder="Name" className="w-full p-1 px-3 rounded bg-slate-100 text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-400" />
              </div>
              <div>
                <label className="block text-white text-xs mb-1 uppercase font-semibold tracking-wider">Email</label>
                <input type="email" placeholder="Email" className="w-full p-1 px-3 rounded bg-slate-100 text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-400" />
              </div>
              <div>
                <label className="block text-white text-xs mb-1 uppercase font-semibold tracking-wider">Phone Number</label>
                <input type="tel" placeholder="Phone Number" className="w-full p-1 px-3 rounded bg-slate-100 text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-400" />
              </div>
              
              {/* Custom Pop Dropdown */}
              <div className="relative">
                <label className="block text-white text-xs mb-1 uppercase font-semibold tracking-wider">What class subject?</label>
                <button 
                  type="button" 
                  onClick={() => setIsSubjectOpen(!isSubjectOpen)}
                  onBlur={() => setTimeout(() => setIsSubjectOpen(false), 200)}
                  className="w-full p-1 px-3 rounded bg-slate-100 text-slate-800 flex justify-between items-center transition-shadow focus:outline-none focus:ring-2 focus:ring-orange-400"
                >
                  <span className={subject ? "text-slate-800" : "text-slate-500"}>
                    {subject || "Select Subject"}
                  </span>
                  <ChevronDown size={18} className={`text-slate-500 transition-transform duration-300 ${isSubjectOpen ? "rotate-180" : ""}`} />
                </button>
                
                {/* Pop Animation Container */}
                <div className={`absolute left-0 right-0 top-full mt-2 bg-white rounded-md shadow-xl z-50 overflow-hidden transform origin-top transition-all duration-300 ease-out ${isSubjectOpen ? "scale-100 opacity-100 translate-y-0 visible" : "scale-95 opacity-0 -translate-y-2 invisible"}`}>
                  <div className="max-h-60 overflow-y-auto">
                    {subjects.map((sub) => (
                      <div 
                        key={sub}
                        onClick={() => { setSubject(sub); setIsSubjectOpen(false); }}
                        className="p-3 hover:bg-teal-50 hover:text-primary cursor-pointer border-b border-gray-100 last:border-0 text-slate-700 text-sm font-medium transition-colors"
                      >
                        {sub}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-white text-xs mb-1 uppercase font-semibold tracking-wider">Message</label>
                <textarea placeholder="Message" rows={3} className="w-full p-1 px-3 rounded bg-slate-100 text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-400"></textarea>
              </div>
              <button type="submit" className="w-full bg-orange-400 text-white  py-2 rounded uppercase tracking-widest transition-colors shadow-lg">
                Submit
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Hero;