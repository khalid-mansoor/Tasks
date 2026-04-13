"use client";

import { useRegistration } from '@/hooks/useRegistration';

export default function FormPage() {
  const {
    formData,
    errors,
    isSubmitted,
    isFocus,
    setIsFocus,
    handleChange,
    handleSubmit,
    resetForm
  } = useRegistration();

  if (isSubmitted) {
    return (
      <div className="max-w-xl mx-auto mt-24 px-6">
        <div className="bg-white p-16 text-center rounded-[60px] shadow-2xl border border-teal-50">
          <div className="w-24 h-24 accent-gradient flex items-center justify-center mx-auto mb-10 rounded-[30px] shadow-xl shadow-teal-100 rotate-6 transition-transform hover:rotate-0">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight leading-none">Authentication<br />Verified</h2>
          <p className="text-slate-500 text-sm font-bold mt-4 mb-12 max-w-xs mx-auto leading-relaxed">
            Welcome to the nexus, <span className="text-teal-600 font-black">{formData.fullName}</span>. Your neural sync is complete.
          </p>
          <button
            onClick={resetForm}
            className="w-full accent-gradient text-white py-5 rounded-3xl text-sm font-black uppercase tracking-widest shadow-xl shadow-teal-100 hover:scale-[1.02] transition-all active:scale-95"
          >
            Enter Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto my-24 bg-white p-10 sm:p-14 rounded-[60px] shadow-2xl border border-slate-50 relative overflow-hidden">
      <div className="absolute top-0 right-10 w-32 h-32 accent-gradient blur-[80px] opacity-20"></div>

      <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
        <div className="space-y-6">
          {[
            { n: 'fullName', l: 'Identity Profile', p: 'FULL NAME', t: 'text' },
            { n: 'email', l: 'Digital Link', p: 'EMAIL ADDRESS', t: 'email' },
            { n: 'phone', l: 'Secure Comms', p: 'PHONE NUMBER', t: 'tel' },
            { n: 'password', l: 'Authentication Key', p: 'PASSWORD', t: 'password' }
          ].map((field) => (
            <div key={field.n} className="space-y-2">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] px-1">
                {field.l}
              </label>
              <div className="relative">
                <input
                  type={field.t}
                  name={field.n}
                  placeholder={field.p}
                  onFocus={() => setIsFocus(field.n)}
                  onBlur={() => setIsFocus('')}
                  className={`w-full px-8 py-5 rounded-[24px] border-2 outline-none transition-all font-bold text-sm ${errors[field.n]
                    ? 'border-red-200 bg-red-50 text-red-900'
                    : isFocus === field.n ? 'border-teal-500 bg-white shadow-xl shadow-teal-50' : 'border-slate-100 bg-slate-50 focus:bg-white'
                    }`}
                  value={formData[field.n]}
                  onChange={handleChange}
                />
                {errors[field.n] && (
                  <div className="absolute right-6 top-1/2 -translate-y-1/2">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                  </div>
                )}
              </div>
              {errors[field.n] && (
                <p className="text-[10px] font-bold text-red-500 px-2 uppercase tracking-widest pt-1">
                  {errors[field.n]}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="pt-6">
          <button
            type="submit"
            className="w-full accent-gradient text-white py-6 rounded-[30px] font-black text-sm uppercase tracking-[0.3em] shadow-xl shadow-teal-100 hover:shadow-teal-200 hover:scale-[1.02] transition-all active:scale-[0.98]"
          >
            Sync Profile
          </button>
        </div>
      </form>
    </div>

  );
}
