import React, { useState, useEffect, useRef } from 'react';
import { GraduationCap, MonitorPlay, Laptop, TrendingUp } from 'lucide-react';



const StatItem = ({ icon: Icon, end, suffix, label, isFloat = false }) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          
          let startTimestamp;
          const duration = 2000; // 2 seconds

          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            
            // Ease out quart formula for smooth animation
            const easeProgress = 1 - Math.pow(1 - progress, 4);
            
            const currentVal = easeProgress * end;
            setCount(currentVal);

            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              setCount(end);
            }
          };

          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [end]);

  // Format the number for display (e.g. 4600 -> 4 600)
  const formatNumber = (num) => {
    if (isFloat) {
      return num.toFixed(1);
    }
    return Math.floor(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  };

  return (
    <div ref={elementRef} className="flex flex-col items-center justify-center p-4">
      <Icon size={56} strokeWidth={1} className="text-white mb-6" />
      <div className="text-4xl md:text-5xl font-bold text-white mb-2">
        {formatNumber(count)} {suffix}
      </div>
      <div className="text-white font-medium text-lg tracking-wide">
        {label}
      </div>
    </div>
  );
};

const Status  = () => {
  return (
    <section className="bg-[#29C5F6] py-10">
      <div className="px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          <StatItem
            icon={GraduationCap} 
            end={4600} 
            suffix="+" 
            label="Trusted Students" 
          />
          <StatItem 
            icon={MonitorPlay} 
            end={247} 
            suffix="+" 
            label="Tutors" 
          />
          <StatItem 
            icon={Laptop} 
            end={1840} 
            suffix="+" 
            label="Online Course" 
          />
          <StatItem 
            icon={TrendingUp} 
            end={99.5} 
            suffix="%" 
            label="Success Rate" 
            isFloat={true}
          />
        </div>
      </div>
    </section>
  );
};

export default Status;