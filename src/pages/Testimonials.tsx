import { Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      role: 'Student',
      content: 'The platform made assignment tracking simple and transparent. I never have to guess what my current progress is or when my next deliverable is due.',
      author: 'Sarah Jenkins',
      program: 'Summer Full Stack Cohort'
    },
    {
      role: 'Mentor',
      content: 'Managing lessons and course ownership became significantly easier. The version control feature for lessons saves us hours of coordination every week.',
      author: 'David Chen',
      program: 'Lead Engineering Mentor'
    },
    {
      role: 'Administrator',
      content: 'Program delivery visibility improved significantly. We can now oversee multiple cohorts simultaneously from a single pane of glass without losing context.',
      author: 'Amanda Martinez',
      program: 'Program Director'
    }
  ];

  return (
    <div className="py-24 bg-bg-light min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-dark-900 mb-6">What our users say</h1>
          <p className="text-xl text-gray-600">Hear from the students, mentors, and administrators using our platform.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col h-full">
              <div className="mb-6">
                <Quote className="h-10 w-10 text-primary-200" />
              </div>
              <p className="text-lg text-dark-900 leading-relaxed mb-8 flex-1 italic">
                "{testimonial.content}"
              </p>
              <div className="pt-6 border-t border-gray-100">
                <p className="font-bold text-dark-900">{testimonial.author}</p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-sm text-gray-500">{testimonial.program}</p>
                  <span className="text-xs font-semibold px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full uppercase tracking-wider">
                    {testimonial.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
