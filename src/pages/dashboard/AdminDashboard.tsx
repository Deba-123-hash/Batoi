import { Users, BookOpen, FolderKanban, Activity, TrendingUp, Download, FileText, FileSpreadsheet } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { useState, useEffect } from 'react';
import { DashboardSkeleton } from '../../components/LoadingSkeleton';
import { useNotification } from '../../contexts/NotificationContext';

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  const { addNotification } = useNotification();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleDownload = (type: 'pdf' | 'csv') => {
    setIsDownloadOpen(false);
    addNotification({
      type: 'success',
      title: 'Download Started',
      message: `Your report is being generated and will download as a ${type.toUpperCase()} file.`
    });
  };

  const engagementData = [
    { name: 'Mon', active: 120, assignments: 45 },
    { name: 'Tue', active: 132, assignments: 52 },
    { name: 'Wed', active: 101, assignments: 38 },
    { name: 'Thu', active: 142, assignments: 65 },
    { name: 'Fri', active: 158, assignments: 78 },
    { name: 'Sat', active: 85, assignments: 25 },
    { name: 'Sun', active: 95, assignments: 30 },
  ];

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-2xl font-bold text-dark-900">Platform Analytics</h2>
          <p className="text-gray-500">Overview of system health and program delivery.</p>
        </div>
        <div className="relative">
          <button 
            onClick={() => setIsDownloadOpen(!isDownloadOpen)}
            className="px-4 py-2 bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-700 text-sm font-medium text-dark-900 dark:text-white rounded-lg hover:bg-gray-50 dark:hover:bg-dark-800 shadow-sm flex items-center gap-2"
          >
            <Download className="h-4 w-4" />
            Download Report
          </button>
          
          {isDownloadOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-700 rounded-lg shadow-lg overflow-hidden z-10">
              <button onClick={() => handleDownload('pdf')} className="w-full text-left px-4 py-3 hover:bg-gray-50 dark:hover:bg-dark-800 flex items-center gap-3 text-sm text-dark-900 dark:text-white">
                <FileText className="h-4 w-4 text-red-500" />
                Export as PDF
              </button>
              <button onClick={() => handleDownload('csv')} className="w-full text-left px-4 py-3 hover:bg-gray-50 dark:hover:bg-dark-800 flex items-center gap-3 text-sm text-dark-900 dark:text-white">
                <FileSpreadsheet className="h-4 w-4 text-green-500" />
                Export as CSV
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Users', value: '4,820', trend: '+12%', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Total Courses', value: '75', trend: '+5%', icon: BookOpen, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'Assignments', value: '1,250', trend: '+18%', icon: FolderKanban, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Active Programs', value: '12', trend: 'Stable', icon: Activity, color: 'text-green-600', bg: 'bg-green-50' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className={`h-10 w-10 ${stat.bg} rounded-lg flex items-center justify-center`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                stat.trend.startsWith('+') ? 'bg-green-50 text-green-700' : 'bg-gray-50 text-gray-600'
              }`}>
                {stat.trend}
              </span>
            </div>
            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
            <p className="text-3xl font-display font-bold text-dark-900 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-dark-900">Student Engagement</h3>
            <TrendingUp className="h-5 w-5 text-gray-400" />
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={engagementData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="active" stroke="#0EA5E9" strokeWidth={3} fillOpacity={1} fill="url(#colorActive)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-dark-900">Assignment Completion Rate</h3>
            <FolderKanban className="h-5 w-5 text-gray-400" />
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={engagementData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#F1F5F9' }}
                />
                <Bar dataKey="assignments" fill="#0057B8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* Program Delivery Status Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-bold text-dark-900">Program Delivery Status</h3>
          <button className="text-sm text-primary-600 font-medium hover:text-primary-700">View All Programs</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Program Name</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Participants</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Delivery Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                { name: 'Summer Internship 2024', participants: 45, status: 'Active', date: '2024-06-01' },
                { name: 'Fall Bootcamp 2024', participants: 60, status: 'Planning', date: '2024-09-01' },
                { name: 'Spring Engineering Cohort', participants: 35, status: 'Completed', date: '2024-01-15' }
              ].map((program, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-dark-900">{program.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{program.participants} Users</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      program.status === 'Active' ? 'bg-green-100 text-green-800' : 
                      program.status === 'Completed' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {program.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{program.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
