import { Settings, GitCommit, LineChart } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Settings,
      title: 'Course Ownership Management',
      description: 'Streamline the administrative overhead of managing educational content by formally delegating responsibility.',
      features: ['Owner assignment', 'Course responsibility', 'Lifecycle management']
    },
    {
      icon: GitCommit,
      title: 'Lesson Version Context',
      description: 'Ensure content quality and consistency across cohorts with professional-grade version control for educational assets.',
      features: ['Version control', 'Content history', 'Update tracking']
    },
    {
      icon: LineChart,
      title: 'Delivered Program Visibility',
      description: 'Gain real-time insights into program health, participant engagement, and operational delivery metrics.',
      features: ['Program dashboard', 'Completion reports', 'Analytics']
    }
  ];

  return (
    <div className="py-24 bg-white min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-dark-900 mb-6">Our Core Services</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive workflow management tools designed for modern educational institutions and corporate internship programs.
          </p>
        </div>

        <div className="space-y-24">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 0;
            return (
              <div key={index} className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12`}>
                <div className="w-full md:w-1/2">
                  <div className="aspect-video bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-center p-12">
                     <div className="h-32 w-32 rounded-full bg-primary-50 flex items-center justify-center">
                        <Icon className="h-16 w-16 text-primary-500" />
                     </div>
                  </div>
                </div>
                <div className="w-full md:w-1/2 space-y-6">
                  <h2 className="text-3xl font-bold text-dark-900">{service.title}</h2>
                  <p className="text-lg text-gray-600 leading-relaxed">{service.description}</p>
                  <ul className="space-y-3 pt-4 border-t border-gray-100">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-3 text-dark-900 font-medium">
                        <div className="h-2 w-2 rounded-full bg-primary-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
