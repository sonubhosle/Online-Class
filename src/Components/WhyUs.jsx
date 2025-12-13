import React from 'react';
import { Users, BookOpen, UserCheck } from 'lucide-react';

const WhyUs = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Empowering Your Success: Why We Are Different</h2>
          <p className="text-gray-500 text-sm max-w-5xl mx-auto leading-relaxed">
            Our team consists of experienced and committed educators ready to help you excel in your online classes such as assignments, homework, quizzes, exams, discussions, student responses, projects, research papers, essays among others.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="bg-white border border-gray-200 p-10 rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.08)] hover:shadow-xl transition-shadow text-center">
            <div className="flex justify-center mb-6">
               <Users size={64} strokeWidth={1} className="text-blue-600" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-slate-900">Excellence experience team</h3>
            <p className="text-gray-500 text-[13px] leading-relaxed font-medium">
              Our professional educators team is prepared to handle any online class you may enroll in! From a single course to a fully online program, we provide all the support you may need for online assignments, quizzes, examinations, discussions, and so forth. Simply tell us what you need, and we will do all the other work.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-gray-200 p-10 rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.08)] hover:shadow-xl transition-shadow text-center">
            <div className="flex justify-center mb-6">
               <BookOpen size={64} strokeWidth={1} className="text-blue-600" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-slate-900">Educational Coherence</h3>
            <p className="text-gray-500 text-[13px] leading-relaxed font-medium">
              We prioritize instructional integrity and adhere to ethical requirements in all our offerings. While we provide assistance, we do not engage in any misleading or educational dishonesty. Our tutors work diligently to complete assignments and assessments based on your instructions and recommendations. We aim to help you excel in your online classes while retaining a reputed standard of integrity.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-gray-200 p-10 rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.08)] hover:shadow-xl transition-shadow text-center">
            <div className="flex justify-center mb-6">
               <Users size={64} strokeWidth={1} className="text-blue-600" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-slate-900">Best Service</h3>
            <p className="text-gray-500 text-[13px] leading-relaxed font-medium">
              We apprehend that every scholar has particular necessities and deadlines. We always try to accommodate your particular needs. Whether you've got a tight closing date or a specific request, certainly allow us to know, and we are able to do our very best to satisfy your requirements. Our ultimate purpose is to provide you with a custom-designed and trouble-free experience.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyUs;