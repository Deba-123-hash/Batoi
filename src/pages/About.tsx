import { CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <div className="py-20 bg-bg-light min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-dark-900 mb-6">About The Platform</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            The Batoi SIP Workflow Hub organizes educational operations into one centralized digital system, ensuring a seamless experience for institutions, mentors, and students.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-16">
          <div className="p-8 md:p-12 border-b border-gray-100">
            <h2 className="text-2xl font-bold text-dark-900 mb-4">Our Mission</h2>
            <p className="text-lg text-gray-600">
              Create transparency and efficiency in learning management. We believe that structured workflows shouldn't be complicated, and tracking learning progress should be intuitive.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100 bg-gray-50/50">
            <div className="p-8">
              <h3 className="text-lg font-bold text-dark-900 mb-4">Students</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary-500 shrink-0 mt-0.5" />
                  <span className="text-gray-600">Better learning visibility</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary-500 shrink-0 mt-0.5" />
                  <span className="text-gray-600">Assignment tracking</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary-500 shrink-0 mt-0.5" />
                  <span className="text-gray-600">Progress monitoring</span>
                </li>
              </ul>
            </div>
            
            <div className="p-8">
              <h3 className="text-lg font-bold text-dark-900 mb-4">Mentors</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary-500 shrink-0 mt-0.5" />
                  <span className="text-gray-600">Easier content management</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary-500 shrink-0 mt-0.5" />
                  <span className="text-gray-600">Lesson updates</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary-500 shrink-0 mt-0.5" />
                  <span className="text-gray-600">Student monitoring</span>
                </li>
              </ul>
            </div>
            
            <div className="p-8">
              <h3 className="text-lg font-bold text-dark-900 mb-4">Administrators</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary-500 shrink-0 mt-0.5" />
                  <span className="text-gray-600">Program analytics</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary-500 shrink-0 mt-0.5" />
                  <span className="text-gray-600">Workflow control</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary-500 shrink-0 mt-0.5" />
                  <span className="text-gray-600">Delivery monitoring</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
