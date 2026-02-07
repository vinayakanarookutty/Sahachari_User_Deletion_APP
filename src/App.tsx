import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

const App = () => {
  // 1. Explicitly type the ref as an HTMLFormElement
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  // 2. Add the FormEvent type to the handler
  const sendEmail = (e: any) => {
    e.preventDefault();
    
    // Safety check to ensure form.current is not null
    if (!form.current) return;

    setStatus('sending');

    const SERVICE_ID = 'service_mn39u6r';
    const TEMPLATE_ID = 'template_8cgerma';
    const PUBLIC_KEY = '0wDBbbH0zQqdlyrYd';

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then(() => {
        setStatus('success');
      }, (error) => {
        console.error('Failed...', error.text);
        setStatus('error');
      });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white shadow-xl rounded-2xl p-8 border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Request Data Deletion</h2>
        <p className="text-slate-500 text-sm mb-6">
          Submit your details below. <strong>Corestone Innovations</strong> will process your request automatically.
        </p>

        {status === 'success' ? (
          <div className="text-center py-10">
            <div className="bg-green-100 text-green-700 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              ✓
            </div>
            <h3 className="text-lg font-bold">Request Received</h3>
            <p className="text-slate-500">We will wipe your data within 30 days.</p>
          </div>
        ) : (
          <form ref={form} onSubmit={sendEmail} className="space-y-4">
            <input type="hidden" name="app_name" value="Sahachari" /> 
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Registered Email</label>
              <input 
                type="email" 
                name="user_email" 
                required 
                placeholder="email@example.com"
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Reason for leaving (Optional)</label>
              <textarea 
                name="reason" 
                rows={3} // 3. Changed "3" (string) to {3} (number)
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
              ></textarea>
            </div>

            <div className="bg-slate-50 p-3 rounded-lg text-xs text-slate-600 mb-4">
              <strong>Data Policy:</strong> Upon verification, your profile, location history, and contact details will be purged. Financial records are kept as required by law.
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className={`w-full py-3 rounded-lg font-bold text-white transition-all ${
                status === 'sending' ? 'bg-slate-400' : 'bg-red-600 hover:bg-red-700 shadow-lg'
              }`}
            >
              {status === 'sending' ? 'Processing...' : 'Confirm Deletion Request'}
            </button>
            
            {status === 'error' && (
              <p className="text-red-500 text-xs text-center">Something went wrong. Please try again.</p>
            )}
          </form>
        )}
      </div>
    </div>
  );
};

export default App;