import React, { useState, useEffect } from 'react';

const testimonials = [
  {
    id: 1,
    name: "Tameka Rogers",
    text: "giving credit where it's due! I reached out for assistance with 4 online courses. they are trustworthy, reliable & service is great! Will be using them for life and highly recommend. Not only did he assist with my courses, but goes over and beyond to help with anything that may not be related to courses. definitely recommend!!!",
    image: "https://picsum.photos/seed/person1/50/50",
    rating: 5
  },
  {
    id: 2,
    name: "Michael Chen",
    text: "Absolutely a lifesaver! I was drowning in assignments for my MBA program while working full-time. The tutors here are knowledgeable and timely. They helped me maintain my GPA without the stress.",
    image: "https://picsum.photos/seed/person2/50/50",
    rating: 5
  },
  {
    id: 3,
    name: "Sarah Jenkins",
    text: "I was skeptical at first about using an online class helper, but this service proved me wrong. Professional, discreet, and high-quality work. I got an A in my Statistics class thanks to them!",
    image: "https://picsum.photos/seed/person3/50/50",
    rating: 5
  }
];

const universities = [
  { id: 1, name: "CONCORDIA", icon: "🏛️", color: "text-primary" },
  { id: 2, name: "ARGOSY", icon: "🌲", color: "text-green-700" },
  { id: 3, name: "STRAYER", icon: "🛡️", color: "text-red-700" },
  { id: 4, name: "DeVry University", icon: "🎓", color: "text-blue-900" }
];

// Duplicate list to create a long scrolling effect
const extendedUniversities = Array(10).fill(universities).flat().map((u, i) => ({ ...u, uniqueId: i }));

const TrustSection = () => {
  const [testimIndex, setTestimIndex] = useState(0);
  const [uniIndex, setUniIndex] = useState(0);
  const [itemsVisible, setItemsVisible] = useState(4); // Default to desktop view

  // Handle Resize for Universities Carousel
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsVisible(1);
      } else if (window.innerWidth < 1024) {
        setItemsVisible(2);
      } else {
        setItemsVisible(4);
      }
    };
    
    handleResize(); // Initial check
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-slide for Universities (One by one)
  useEffect(() => {
    const timer = setInterval(() => {
      setUniIndex((prev) => {
        // If we reach near the end, snap back to start (simple loop)
        if (prev >= extendedUniversities.length - itemsVisible) {
          return 0;
        }
        return prev + 1;
      });
    }, 3000); // Slide every 3 seconds

    return () => clearInterval(timer);
  }, [itemsVisible]);

  // Auto-slide for Testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setTestimIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000); 

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Logos Section (Carousel) */}
        <div className="text-center mb-16 overflow-hidden">
          <p className="text-primary font-bold tracking-wide uppercase mb-2">Trusted by 10K Students Worldwide</p>
          <h2 className="text-3xl font-bold text-slate-800 mb-8">We Help Services Trusted By University Students</h2>
          <p className="text-gray-500 max-w-4xl mx-auto text-sm mb-12">
            We has earned the trust of students from different corners of the world. 100000+ students from different top-notch universities have benefitted from Online class done services.
          </p>

          <div className="relative w-full overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${uniIndex * (100 / itemsVisible)}%)` }}
            >
              {extendedUniversities.map((uni) => (
                 <div 
                   key={uni.uniqueId}
                   className="flex-shrink-0 px-4"
                   style={{ width: `${100 / itemsVisible}%` }}
                 >
                   <div className="flex items-center justify-center gap-3 bg-white px-6 py-4 rounded-xl shadow-sm border border-gray-100 h-full hover:shadow-md transition-shadow">
                     <span className={`text-3xl md:text-4xl ${uni.color}`}>{uni.icon}</span> 
                     <span className="text-lg md:text-xl font-serif font-bold text-slate-700">{uni.name}</span>
                   </div>
                 </div>
              ))}
            </div>
          </div>
          
          {/* Slider Controls (Optional visual indicator) */}
          <div className="flex justify-center gap-1 mt-6">
            <div className="h-1 w-24 bg-gray-200 rounded-full overflow-hidden">
               <div 
                 className="h-full bg-primary transition-all duration-500"
                 style={{ width: `${((uniIndex + 1) / (extendedUniversities.length - itemsVisible)) * 100}%` }}
               ></div>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-300 my-12"></div>

        {/* Testimonial Slider */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-800 mb-12">Testimonials</h2>
          
          <div className="relative min-h-[300px]">
             {testimonials.map((testimonial, index) => (
                <div 
                  key={testimonial.id}
                  className={`
                    absolute top-0 left-0 w-full transition-all duration-700 ease-in-out
                    ${index === testimIndex ? 'opacity-100 translate-x-0 z-10' : 'opacity-0 translate-x-10 -z-10'}
                  `}
                >
                  <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 relative mx-4 md:mx-0">
                     <span className="text-6xl text-gray-200 absolute top-4 left-6 font-serif">"</span>
                     <p className="text-gray-600 italic mb-6 relative z-10 pt-4 leading-relaxed">
                       {testimonial.text}
                     </p>
                     <div className="flex items-center justify-center gap-4">
                       <img src={testimonial.image} className="w-12 h-12 rounded-full object-cover" alt={testimonial.name} />
                       <div className="text-left">
                         <h4 className="font-bold text-slate-800 text-sm">{testimonial.name}</h4>
                         <div className="flex text-yellow-400 text-xs">
                           {[...Array(testimonial.rating)].map((_, i) => (
                             <span key={i}>★</span>
                           ))}
                         </div>
                       </div>
                     </div>
                  </div>
                </div>
             ))}
          </div>

          {/* Testimonial Slider Dots */}
          <div className="flex justify-center gap-2 mt-8 z-20 relative">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setTestimIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                  index === testimIndex ? 'bg-primary scale-125' : 'bg-gray-400 hover:bg-gray-600'
                }`}
                aria-label={`Go to testimonial slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default TrustSection;