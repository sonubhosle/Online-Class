import React from 'react';
import { ArrowRight } from 'lucide-react';

const blogs = [
  {
    title: "How to Take Online Courses ( Advantage & disadvantages )",
    date: "November 3, 2024",
    excerpt: "In this fast-paced world, the contemporary learning system has changed. It has taken a convenient and flexible format through online...",
    img: "https://picsum.photos/seed/blog1/400/250"
  },
  {
    title: "A Comparative Analysis of Online and Offline Classes",
    date: "November 15, 2024",
    excerpt: "Integrating new technologies changes the educational sector by enhancing the learning experiences and providing diverse learning methodologies...",
    img: "https://picsum.photos/seed/blog2/400/250"
  },
  {
    title: "Can I Hire Someone to Take My Exam",
    date: "November 17,a 2024",
    excerpt: "There are several benefits to online learning over traditional learning, including flexibility, self-paced study, and a comfortable learning environment.",
    img: "https://picsum.photos/seed/blog3/400/250"
  }
];

const Blogs = () => {
  return (
    <section className="py-20 bg-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-slate-800 mb-12">Checkout Our Latest Blogs</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog, idx) => (
            <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-gray-200 flex flex-col">
              <img src={blog.img} alt={blog.title} className="w-full h-48 object-cover" />
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-bold text-lg mb-2 text-slate-800 line-clamp-2">{blog.title}</h3>
                <div className="text-xs text-gray-400 mb-4">{blog.date}</div>
                <p className="text-sm text-gray-600 mb-4 flex-1">{blog.excerpt}</p>
                <a href="#" className="text-primary font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Read More <ArrowRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <h2 className="text-2xl font-bold text-center text-slate-800 mb-8">Frequently Asked Questions</h2>
          <div className="bg-white rounded-lg shadow p-4 text-center text-gray-500">
            [FAQ Accordion Component Placeholder]
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blogs;