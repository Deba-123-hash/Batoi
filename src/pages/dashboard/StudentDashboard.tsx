import { FolderKanban, Activity, CheckCircle, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';
import { DashboardSkeleton } from '../../components/LoadingSkeleton';
import { ChatWidget } from '../../components/ChatWidget';

export default function StudentDashboard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="space-y-6">
      {/* Profile & Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex flex-col items-center text-center">
            <div className="h-20 w-20 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-2xl font-bold mb-4">
              SU
            </div>
            <h3 className="text-lg font-bold text-dark-900">Student User</h3>
            <p className="text-sm text-gray-500 mb-6">Full Stack Development Cohort</p>
            
            <div className="w-full text-left bg-gray-50 p-4 rounded-xl">
              <p className="text-sm font-medium text-dark-900 mb-2">Overall Progress</p>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-2xl font-bold text-primary-600">75%</span>
              </div>
              <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-primary-500 w-3/4 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center">
            <div className="flex items-center justify-between mb-4">
              <div className="h-10 w-10 bg-amber-50 rounded-lg flex items-center justify-center">
                <FolderKanban className="h-5 w-5 text-amber-600" />
              </div>
            </div>
            <h4 className="text-gray-500 text-sm font-medium mb-1">Assignments</h4>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-display font-bold text-dark-900">15/20</span>
              <span className="text-sm text-gray-500 font-medium">Completed</span>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center">
            <div className="flex items-center justify-between mb-4">
              <div className="h-10 w-10 bg-green-50 rounded-lg flex items-center justify-center">
                <Activity className="h-5 w-5 text-green-600" />
              </div>
            </div>
            <h4 className="text-gray-500 text-sm font-medium mb-1">Learning Hours</h4>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-display font-bold text-dark-900">120</span>
              <span className="text-sm text-gray-500 font-medium">Hours logged</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center">
            <div className="flex items-center justify-between mb-4">
              <div className="h-10 w-10 bg-blue-50 rounded-lg flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-blue-600" />
              </div>
            </div>
            <h4 className="text-gray-500 text-sm font-medium mb-1">Current Course</h4>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-display font-bold text-dark-900 truncate">React Fundamentals</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Assignments */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-dark-900">Active Assignments</h3>
            <button className="text-sm text-primary-600 font-medium hover:text-primary-700">View All</button>
          </div>
          <div className="divide-y divide-gray-100">
            {[
              { title: 'Build a Todo App', course: 'React Fundamentals', due: '2 Days', status: 'In Progress' },
              { title: 'Design Database Schema', course: 'Database Architecture', due: '1 Week', status: 'Not Started' }
            ].map((assignment, i) => (
              <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer">
                <div>
                  <h4 className="font-semibold text-dark-900 text-sm">{assignment.title}</h4>
                  <p className="text-xs text-gray-500 mt-1">{assignment.course}</p>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded-md mb-1">
                    <Clock className="h-3 w-3" /> Due in {assignment.due}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-dark-900">Recent Activity</h3>
          </div>
          <div className="p-6">
            <div className="space-y-6">
              {[
                { title: 'Assignment Graded', desc: 'Express Server Setup was graded: 95/100', time: '2 hours ago' },
                { title: 'Lesson Completed', desc: 'Finished reading "React Hooks Deep Dive"', time: 'Yesterday' },
                { title: 'Course Enrolled', desc: 'Started Full Stack Development', time: '1 week ago' }
              ].map((activity, i) => (
                <div key={i} className="flex gap-4 relative">
                  {i !== 2 && <div className="absolute top-8 left-2 bottom-[-24px] w-0.5 bg-gray-100"></div>}
                  <div className="h-4 w-4 rounded-full bg-primary-100 border-2 border-primary-500 mt-1 shrink-0 z-10"></div>
                  <div>
                    <p className="text-sm font-semibold text-dark-900">{activity.title}</p>
                    <p className="text-sm text-gray-600 mt-0.5">{activity.desc}</p>
                    <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <ChatWidget currentUserRole="student" currentUserName="Student User" />
    </div>
  );
}
