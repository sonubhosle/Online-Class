import React from 'react';
import { ArrowRight } from 'lucide-react';

const subjects = [
  { title: "ACCOUNTING", image: "https://www.completemyonlineclass.com/wp-content/uploads/2024/08/New-Project-10.png", color: "border-blue-400" },
  { title: "ALGEBRA", image: "https://www.completemyonlineclass.com/wp-content/uploads/2024/08/New-Project-9.png", color: "border-yellow-400" },
  { title: "BIOLOGY", image: "https://www.completemyonlineclass.com/wp-content/uploads/2024/08/New-Project-8.webp", color: "border-green-400" },
  { title: "COMMUNICATION", image: "https://www.completemyonlineclass.com/wp-content/uploads/2024/08/New-Project-4.png", color: "border-red-400" },
];

const Library= () => {
  return (
    <section className="py-10 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Our Library</h2>
          <div className="h-1 w-20 bg-secondary mx-auto mt-4 rounded"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {subjects.map((sub, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-lg shadow-lg bg-white ">
              <div className="relative h-70">
                <img src={sub.image} alt={sub.title} className="w-full h-full object-cover  " />                
            
              </div>
              
              <div className="bg-orange-400 text-white text-center py-3 font-bold tracking-wide cursor-pointer underline capitalize">
                {sub.title.charAt(0) + sub.title.slice(1).toLowerCase()}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="bg-orange-400 text-white px-8 py-3 rounded font-bold inline-flex items-center gap-2 shadow-lg transition-all">
            View All <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Library;