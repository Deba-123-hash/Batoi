import { useState } from 'react';
import { Mail, Phone, MapPin, Send, ArrowRight } from 'lucide-react';
import { z } from 'zod';
import { useZodForm } from '../hooks/useZodForm';
import { useNotification } from '../contexts/NotificationContext';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  organization: z.string().optional(),
  phone: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const { addNotification } = useNotification();
  
  const { register, handleSubmit, formState: { errors }, reset } = useZodForm({
    schema: contactSchema,
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus('submitting');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      addNotification({
        type: 'success',
        title: 'Message Sent',
        message: 'We will get back to you shortly.',
      });
      reset();
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <div className="py-24 bg-white min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-dark-900 mb-6">Get in touch</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Have questions about our workflow hub? Our team is ready to help you optimize your educational programs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h3 className="text-2xl font-bold text-dark-900 mb-6">Contact Information</h3>
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 bg-primary-50 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-dark-900 mb-1">Email Support</h4>
                  <p className="text-gray-600">support@batoisip.example.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 bg-primary-50 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-dark-900 mb-1">Phone</h4>
                  <p className="text-gray-600">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 bg-primary-50 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-dark-900 mb-1">Office</h4>
                  <p className="text-gray-600">123 Education Plaza, Suite 400<br/>Tech District, CA 90210</p>
                </div>
              </div>
            </div>

            <div className="p-8 bg-gray-50 rounded-2xl border border-gray-100">
              <h4 className="font-bold text-dark-900 mb-2">Program Enquiries</h4>
              <p className="text-gray-600 text-sm mb-4">Looking to implement Batoi SIP for your next large-scale internship program?</p>
              <a href="/booking" className="text-primary-600 font-medium hover:text-primary-700 flex items-center gap-2">
                Book a consultation <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input {...register('name')} type="text" id="name" className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${errors.name ? 'border-red-300' : 'border-gray-300'}`} />
                  {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input {...register('email')} type="email" id="email" className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${errors.email ? 'border-red-300' : 'border-gray-300'}`} />
                  {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="organization" className="block text-sm font-medium text-gray-700 mb-2">Organization</label>
                  <input {...register('organization')} type="text" id="organization" className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${errors.organization ? 'border-red-300' : 'border-gray-300'}`} />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone (Optional)</label>
                  <input {...register('phone')} type="tel" id="phone" className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-primary-500 focus:border-primary-500 ${errors.phone ? 'border-red-300' : 'border-gray-300'}`} />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea {...register('message')} id="message" rows={5} className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none ${errors.message ? 'border-red-300' : 'border-gray-300'}`}></textarea>
                {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>}
              </div>

              <button 
                type="submit" 
                disabled={status === 'submitting' || status === 'success'}
                className="w-full py-4 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {status === 'idle' && <><Send className="h-5 w-5" /> Send Message</>}
                {status === 'submitting' && 'Sending...'}
                {status === 'success' && 'Message Sent!'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
