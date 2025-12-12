import React from 'react';
import { Lock, Wifi, Star, Zap, Search, Users } from 'lucide-react';

const features = [
  {
    icon: Lock,
    title: "Encrypted Comms",
    desc: "Your connection to our website and apps is secured with 2048-bit RSA encryption, which provides a high level of security. All messages exchanged with us are automatically deleted after 30 days.",
    variant: 'blue'
  },
  {
    icon: Wifi,
    title: "IP Check Safe",
    desc: "We operate a custom-built VPN network across the U.S. that helps us bypass IP checks. Our tutors use this VPN to submit all work, ensuring the traffic appears to originate from your city and state.",
    variant: 'white'
  },
  {
    icon: Star,
    title: "Real Americans",
    desc: "Rest assured, you are working with exceptional tutors and customer support, all based in the U.S. Feel free to call us Monday through Friday, from 9:00 AM to 9:00 PM EST, to verify this yourself.",
    variant: 'blue'
  },
  {
    icon: Zap,
    title: "Quick Responses",
    desc: "Our team ensures quick and efficient responses for all your needs, whether it's updating online class guidelines, modifying assignment requests, or communicating with...",
    variant: 'white'
  },
  {
    icon: Search,
    title: "Proactive Monitoring",
    desc: "We proactively oversee all aspects of your orders. Our scheduling system includes several fail-safe mechanisms to ensure that every component is handled with care and...",
    variant: 'blue'
  },
  {
    icon: Users,
    title: "Deep Bench",
    desc: "With a team of over 90 full-time tutors and 100 part-time tutors from top universities across the U.S., we have a deep bench of expertise and can competently handle a wide range of...",
    variant: 'white'
  }
];

const Features = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className={`
                relative p-8 text-center rounded-lg shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-all duration-300 flex flex-col items-center h-full
                ${feature.variant === 'blue' ? 'bg-[#29C5F6] text-slate-900' : 'bg-white text-slate-900 border border-gray-100'}
              `}
            >
              <div className="mb-6 relative flex justify-center items-center">
                 {/* Decorative background element for icon */}
                 <div className="absolute w-24 h-1 bg-transparent flex justify-between items-center opacity-30">
                    <div className={`w-1.5 h-1.5 rounded-full ${feature.variant === 'blue' ? 'bg-white' : 'bg-gray-200'}`}></div>
                    <div className={`w-1.5 h-1.5 rounded-full ${feature.variant === 'blue' ? 'bg-white' : 'bg-gray-200'}`}></div>
                    <div className={`w-1.5 h-1.5 rounded-full ${feature.variant === 'blue' ? 'bg-white' : 'bg-gray-200'}`}></div>
                 </div>
                 
                 <feature.icon size={52} strokeWidth={2} className="relative z-10 text-black mb-2" />
              </div>
              
              <h3 className="text-xl font-bold mb-4 text-black">{feature.title}</h3>
              <p className={`text-[15px] leading-relaxed font-medium ${feature.variant === 'blue' ? 'text-slate-800' : 'text-slate-600'}`}>
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;