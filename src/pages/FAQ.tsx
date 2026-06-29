import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const faqs = [
    {
      question: 'What is Batoi SIP Workflow Hub?',
      answer: 'It is a comprehensive digital workflow management platform specifically designed to handle the complexities of educational courses, assignments, mentor responsibilities, and internship program delivery.'
    },
    {
      question: 'Who can use this platform?',
      answer: 'The platform is built for a multi-role ecosystem involving Students (learners), Mentors (instructors/reviewers), Course Owners (content managers), and Administrators (program directors).'
    },
    {
      question: 'How does course ownership work?',
      answer: 'Course ownership allows institutions to assign specific individuals as the definitive owners of a curriculum. Owners are responsible for the lifecycle, updates, and overall quality of the course content.'
    },
    {
      question: 'How are lessons version controlled?',
      answer: 'Every update to a lesson is tracked with version numbers. Mentors can view the complete history of changes, compare versions, and ensure that students always have access to the approved, published content.'
    },
    {
      question: 'How are programs monitored?',
      answer: 'Administrators have access to a centralized dashboard showing real-time metrics on program delivery, participant engagement, assignment completion rates, and overall cohort progress.'
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="py-24 bg-bg-light min-h-screen">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-dark-900 mb-6">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-600">Everything you need to know about the platform.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden transition-all duration-200"
            >
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-lg text-dark-900">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="h-5 w-5 text-gray-500 shrink-0" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500 shrink-0" />
                )}
              </button>
              
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-gray-600 leading-relaxed pt-2 border-t border-gray-100">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
