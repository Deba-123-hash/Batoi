import { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Users, ArrowRight, Monitor, Briefcase } from 'lucide-react';
import { z } from 'zod';
import { useZodForm } from '../hooks/useZodForm';
import { useNotification } from '../contexts/NotificationContext';

const bookingSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  purpose: z.enum(['Product Demo', 'Mentor Discussion', 'Program Consultation'], {
    errorMap: () => ({ message: 'Please select a purpose' }),
  }),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
});

type BookingFormData = z.infer<typeof bookingSchema>;

export default function Booking() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const { addNotification } = useNotification();
  
  const { register, handleSubmit, formState: { errors } } = useZodForm({
    schema: bookingSchema,
  });

  const onSubmit = (data: BookingFormData) => {
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      addNotification({
        type: 'success',
        title: 'Booking Confirmed',
        message: 'A calendar invitation has been sent to your email.',
      });
    }, 1500);
  };

  if (status === 'success') {
    return (
      <div className="py-24 bg-bg-light min-h-screen flex items-center justify-center">
        <div className="bg-white p-12 rounded-3xl shadow-xl border border-gray-100 max-w-lg text-center">
          <div className="h-20 w-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="h-10 w-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-display font-bold text-dark-900 mb-4">Booking Confirmed</h2>
          <p className="text-gray-600 mb-8">We have sent a calendar invitation to your email. We look forward to speaking with you.</p>
          <a href="/" className="inline-block px-8 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700">
            Return Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="py-24 bg-white min-h-screen">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-dark-900 mb-6">Book a Consultation</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Schedule a dedicated session to discuss product demos, mentor onboarding, or program requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
              <h3 className="font-bold text-dark-900 text-xl mb-6">Session Types</h3>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="mt-1 h-10 w-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                    <Monitor className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-dark-900">Product Demo</h4>
                    <p className="text-sm text-gray-500 mt-1">30 min • Full platform walkthrough</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="mt-1 h-10 w-10 bg-purple-50 rounded-lg flex items-center justify-center shrink-0">
                    <Users className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-dark-900">Mentor Discussion</h4>
                    <p className="text-sm text-gray-500 mt-1">45 min • Instructor onboarding</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="mt-1 h-10 w-10 bg-amber-50 rounded-lg flex items-center justify-center shrink-0">
                    <Briefcase className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-dark-900">Program Consultation</h4>
                    <p className="text-sm text-gray-500 mt-1">60 min • Custom implementation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input {...register('name')} type="text" className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-primary-500 ${errors.name ? 'border-red-300' : 'border-gray-300'}`} />
                    {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Work Email</label>
                    <input {...register('email')} type="email" className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-primary-500 ${errors.email ? 'border-red-300' : 'border-gray-300'}`} />
                    {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-4">Purpose of Booking</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {['Product Demo', 'Mentor Discussion', 'Program Consultation'].map((purpose) => (
                      <label key={purpose} className="relative flex cursor-pointer rounded-lg border bg-white p-4 shadow-sm focus:outline-none hover:bg-gray-50 has-[:checked]:border-primary-500 has-[:checked]:ring-1 has-[:checked]:ring-primary-500">
                        <input {...register('purpose')} type="radio" value={purpose} className="sr-only" />
                        <span className="flex flex-1 text-sm font-medium text-dark-900">{purpose}</span>
                      </label>
                    ))}
                  </div>
                  {errors.purpose && <p className="mt-1 text-sm text-red-600">{errors.purpose.message}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <CalendarIcon className="h-5 w-5 text-gray-400" />
                      </div>
                      <input {...register('date')} type="date" className={`w-full pl-10 pr-4 py-3 rounded-lg border focus:ring-2 focus:ring-primary-500 ${errors.date ? 'border-red-300' : 'border-gray-300'}`} />
                    </div>
                    {errors.date && <p className="mt-1 text-sm text-red-600">{errors.date.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Time</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Clock className="h-5 w-5 text-gray-400" />
                      </div>
                      <select {...register('time')} className={`w-full pl-10 pr-4 py-3 rounded-lg border focus:ring-2 focus:ring-primary-500 appearance-none bg-white ${errors.time ? 'border-red-300' : 'border-gray-300'}`}>
                        <option value="">Select a time</option>
                        <option value="09:00">09:00 AM EST</option>
                        <option value="11:00">11:00 AM EST</option>
                        <option value="13:00">01:00 PM EST</option>
                        <option value="15:00">03:00 PM EST</option>
                      </select>
                    </div>
                    {errors.time && <p className="mt-1 text-sm text-red-600">{errors.time.message}</p>}
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={status === 'submitting'}
                  className="w-full py-4 bg-dark-900 text-white rounded-lg font-medium hover:bg-black transition-colors flex items-center justify-center gap-2"
                >
                  {status === 'submitting' ? 'Confirming...' : 'Confirm Booking'}
                  <ArrowRight className="h-5 w-5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
