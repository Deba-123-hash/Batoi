import { Users, FileText, CheckSquare, AlertCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { DashboardSkeleton } from '../../components/LoadingSkeleton';
import { ChatWidget } from '../../components/ChatWidget';

export default function MentorDashboard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-10 w-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <Users className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Active Students</p>
              <p className="text-2xl font-bold text-dark-900">45</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-10 w-10 bg-purple-50 rounded-lg flex items-center justify-center">
              <FileText className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Courses Managed</p>
              <p className="text-2xl font-bold text-dark-900">3</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-10 w-10 bg-amber-50 rounded-lg flex items-center justify-center">
              <CheckSquare className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Pending Reviews</p>
              <p className="text-2xl font-bold text-dark-900">12</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-10 w-10 bg-green-50 rounded-lg flex items-center justify-center">
              <AlertCircle className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Draft Lessons</p>
              <p className="text-2xl font-bold text-dark-900">2</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Course Management Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-dark-900">My Managed Courses</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Course Name</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Students</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { name: 'Full Stack Development', status: 'Active', students: 45 },
                  { name: 'UI/UX Design Principles', status: 'Active', students: 30 },
                  { name: 'Database Architecture', status: 'Draft', students: 0 }
                ].map((course, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-dark-900">{course.name}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        course.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {course.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">{course.students}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Lesson Versions Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-dark-900">Recent Lesson Versions</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Lesson Name</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Version</th>
                  <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { name: 'React Fundamentals', version: 'v1.2', updated: '2 days ago', status: 'published' },
                  { name: 'Express Server Setup', version: 'v2.0', updated: '4 days ago', status: 'published' },
                  { name: 'Database Integration', version: 'v1.0', updated: '1 week ago', status: 'draft' }
                ].map((lesson, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-dark-900">
                      {lesson.name}
                      {lesson.status === 'draft' && <span className="ml-2 text-xs text-amber-600 bg-amber-50 px-2 py-0.5 rounded">Draft</span>}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 font-mono bg-gray-50/50">{lesson.version}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{lesson.updated}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <ChatWidget currentUserRole="mentor" currentUserName="Mentor David" />
    </div>
  );
}
