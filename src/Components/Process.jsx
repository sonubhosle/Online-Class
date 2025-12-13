import React from 'react';
import { HandHelping, UserCheck, ClipboardCheck } from 'lucide-react';

const Process = () => {
  return (
    <section className="pb-20 bg-white">
       <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Online Course Help from Beginning to Final Exam</h2>
          <p className="text-gray-400 text-sm">Take Help to Complete Your Course Work</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {/* Card 1 */}
           <div className="bg-white border border-gray-200 p-10 rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.08)] hover:shadow-xl transition-shadow text-center">
             <div className="flex justify-center mb-6">
                <HandHelping size={64} strokeWidth={1} className="text-blue-600" />
             </div>
             <h3 className="text-xl font-bold mb-4 text-slate-900">Subject Guidance</h3>
             <p className="text-gray-500 text-[13px] leading-relaxed font-medium">
               We can help you right from the beginning of the class by taking care of all the essential tasks. Our tutors can help with the entire path work, syllabus evaluation and different requirements of the course. We can also provide guidance on other topics or in case you face any Financial Aid troubles.
             </p>
           </div>

           {/* Card 2 */}
           <div className="bg-white border border-gray-200 p-10 rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.08)] hover:shadow-xl transition-shadow text-center">
             <div className="flex justify-center mb-6">
                <UserCheck size={64} strokeWidth={1} className="text-blue-600" />
             </div>
             <h3 className="text-xl font-bold mb-4 text-slate-900">Expert Support</h3>
             <p className="text-gray-500 text-[13px] leading-relaxed font-medium">
               Throughout the path, our tutors provide continuous support. We help with assignments, discussions and other course-related updates. Our skilled tutors Will update you after finishing the assignments, quizzes, discussions, projects and examination practice.
             </p>
           </div>

           {/* Card 3 */}
           <div className="bg-white border border-gray-200 p-10 rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.08)] hover:shadow-xl transition-shadow text-center">
             <div className="flex justify-center mb-6">
                <ClipboardCheck size={64} strokeWidth={1} className="text-blue-600" />
             </div>
             <h3 className="text-xl font-bold mb-4 text-slate-900">Evaluate Progress</h3>
             <p className="text-gray-500 text-[13px] leading-relaxed font-medium">
               From day one we are here to provide you assistance or any help you want during the course. Just let us know evaluate your progress and we will make sure that you get on track by finishing your missed assignments.
             </p>
           </div>
        </div>
       </div>
    </section>
  );
};

export default Process;