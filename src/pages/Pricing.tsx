import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Pricing() {
  const plans = [
    {
      name: 'Student Plan',
      price: 'Free',
      description: 'Essential tools for individual learners.',
      features: ['Course access', 'Assignment tracking', 'Progress dashboard'],
      cta: 'Sign Up',
      primary: false
    },
    {
      name: 'Professional Plan',
      price: '$49',
      period: '/month',
      description: 'Advanced tools for mentors and instructors.',
      features: ['Course management', 'Lesson management', 'Mentor tools', 'Assignment review', 'Basic analytics'],
      cta: 'Start Free Trial',
      primary: true
    },
    {
      name: 'Enterprise Plan',
      price: 'Custom',
      description: 'Complete workflow for large institutions.',
      features: ['Multiple users', 'Advanced Analytics', 'Complete workflow management', 'API access', 'Dedicated support'],
      cta: 'Contact Sales',
      primary: false
    }
  ];

  return (
    <div className="py-24 bg-bg-light min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-dark-900 mb-6">Simple, transparent pricing</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the plan that best fits your educational workflow needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`rounded-2xl flex flex-col p-8 ${
                plan.primary 
                  ? 'bg-dark-900 text-white shadow-xl scale-105 border-none' 
                  : 'bg-white border border-gray-200 shadow-sm'
              }`}
            >
              <h3 className={`text-xl font-semibold mb-2 ${plan.primary ? 'text-white' : 'text-dark-900'}`}>
                {plan.name}
              </h3>
              <p className={`text-sm mb-6 ${plan.primary ? 'text-gray-300' : 'text-gray-500'}`}>
                {plan.description}
              </p>
              
              <div className="mb-8">
                <span className={`text-4xl font-display font-bold ${plan.primary ? 'text-white' : 'text-dark-900'}`}>
                  {plan.price}
                </span>
                {plan.period && (
                  <span className={plan.primary ? 'text-gray-300' : 'text-gray-500'}>
                    {plan.period}
                  </span>
                )}
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-3">
                    <Check className={`h-5 w-5 shrink-0 ${plan.primary ? 'text-primary-400' : 'text-primary-600'}`} />
                    <span className={plan.primary ? 'text-gray-200' : 'text-gray-600'}>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link 
                to={plan.name === 'Enterprise Plan' ? '/contact' : '/login'}
                className={`w-full py-3 px-4 rounded-xl font-medium text-center transition-colors ${
                  plan.primary 
                    ? 'bg-primary-500 text-white hover:bg-primary-600' 
                    : 'bg-primary-50 text-primary-700 hover:bg-primary-100'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
