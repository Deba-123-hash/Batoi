import { Link } from 'react-router-dom';
import { BookOpen, Users, FolderKanban, Activity, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-20 pb-32">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-[0.03]" />
        
        <div className="container mx-auto px-4 relative">
          <div className="text-center max-w-4xl mx-auto">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-display font-bold text-dark-900 tracking-tight leading-tight mb-6"
            >
              Track Learning.<br className="hidden md:block"/> Manage Content.<br className="hidden md:block"/> Deliver Programs.
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              A centralized workflow platform for managing courses, assignments, lesson versions, ownership responsibilities, and internship program delivery.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link to="/services" className="px-8 py-4 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 transition-colors flex items-center gap-2">
                Explore Catalog
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/about" className="px-8 py-4 bg-white text-dark-900 border border-gray-200 rounded-xl font-medium hover:bg-gray-50 transition-colors">
                View Programs
              </Link>
            </motion.div>
          </div>

          {/* Dashboard Preview */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="mt-20 max-w-5xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
          >
            <div className="h-12 bg-gray-50 border-b border-gray-100 flex items-center px-4 gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
            </div>
            <div className="p-8 grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="md:col-span-1 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-lg">
                    SU
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Student Profile</p>
                    <p className="font-semibold text-dark-900">Student User</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <p className="text-sm text-gray-500 mb-1">Course Progress</p>
                    <div className="flex items-end gap-2">
                      <span className="text-2xl font-bold text-dark-900">75%</span>
                    </div>
                    <div className="h-2 w-full bg-gray-200 rounded-full mt-3 overflow-hidden">
                      <div className="h-full bg-primary-500 w-3/4 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-6">
                 <div className="p-6 border border-gray-100 rounded-xl shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-dark-900">Assignments</h3>
                      <FolderKanban className="h-5 w-5 text-gray-400" />
                    </div>
                    <p className="text-3xl font-display font-bold text-dark-900 mb-1">15/20</p>
                    <p className="text-sm text-gray-500">Completed</p>
                 </div>
                 <div className="p-6 border border-gray-100 rounded-xl shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-dark-900">Learning Hours</h3>
                      <Activity className="h-5 w-5 text-gray-400" />
                    </div>
                    <p className="text-3xl font-display font-bold text-dark-900 mb-1">120</p>
                    <p className="text-sm text-gray-500">Hours</p>
                 </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-bg-light">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark-900 mb-4">Everything you need to manage education</h2>
            <p className="text-lg text-gray-600">A comprehensive suite of tools designed specifically for educational workflow and internship program management.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="h-12 w-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-dark-900 mb-3">Course Ownership</h3>
              <p className="text-gray-600 mb-6 line-clamp-3">Manage course ownership, responsibilities, mentors, and learning assets effectively.</p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Assign course owners</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Track ownership</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Manage lifecycle</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="h-12 w-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-dark-900 mb-3">Lesson Tracking</h3>
              <p className="text-gray-600 mb-6 line-clamp-3">Maintain complete lesson history and content changes with robust version control.</p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Version numbers</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Update history</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Change tracking</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="h-12 w-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mb-6">
                <FolderKanban className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-dark-900 mb-3">Assignment Catalog</h3>
              <p className="text-gray-600 mb-6 line-clamp-3">Organize assignments according to courses and lessons for streamlined tracking.</p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Categorization</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Difficulty levels</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Submission tracking</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="h-12 w-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mb-6">
                <Activity className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-dark-900 mb-3">Program Visibility</h3>
              <p className="text-gray-600 mb-6 line-clamp-3">Monitor internship program delivery and performance from a centralized dashboard.</p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Program status</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Participation tracking</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-500" /> Analytics & Reports</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-24 bg-white border-y border-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark-900 mb-4">A streamlined process</h2>
            <p className="text-lg text-gray-600">The platform organizes complex educational operations into an intuitive step-by-step workflow.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto relative">
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-100" />
            
            {[
              { step: '01', title: 'Create Course', desc: 'Initialize standard curriculum structure' },
              { step: '02', title: 'Assign Owner', desc: 'Delegate content responsibilities' },
              { step: '03', title: 'Manage Versions', desc: 'Iterate on lesson content safely' },
              { step: '04', title: 'Deliver Program', desc: 'Track internship cohorts' }
            ].map((item, index) => (
              <div key={index} className="relative bg-white z-10 pt-8 text-center px-4">
                <div className="h-16 w-16 mx-auto bg-primary-50 rounded-full border-4 border-white flex items-center justify-center text-primary-600 font-bold text-xl mb-6 shadow-sm">
                  {item.step}
                </div>
                <h4 className="text-lg font-bold text-dark-900 mb-2">{item.title}</h4>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-24 bg-dark-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-dark-800">
            <div>
              <p className="text-4xl md:text-5xl font-display font-bold text-primary-400 mb-2">50+</p>
              <p className="text-gray-400 font-medium">Courses Managed</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-display font-bold text-primary-400 mb-2">500+</p>
              <p className="text-gray-400 font-medium">Assignments</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-display font-bold text-primary-400 mb-2">120+</p>
              <p className="text-gray-400 font-medium">Students</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-display font-bold text-primary-400 mb-2">25+</p>
              <p className="text-gray-400 font-medium">Programs</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
