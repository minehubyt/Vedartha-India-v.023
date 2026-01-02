
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Share2, Facebook, Linkedin, Mail, Twitter, ChevronDown, Upload, FileText, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';

interface RFPPageProps {
  onSubmit?: (data: any) => Promise<void>;
}

const RFPPage: React.FC<RFPPageProps> = ({ onSubmit }) => {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    serviceLine: '',
    otherService: '',
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    jobTitle: '',
    country: 'India',
    projectOverview: '',
    budgetRange: '',
    consent: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as any;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      await onSubmit(formData);
    }
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isStep1Valid = formData.serviceLine && (formData.serviceLine !== 'Other' || formData.otherService.trim() !== '');

  if (isSubmitted) {
    return (
      <div className="bg-black min-h-screen flex items-center justify-center pt-20">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-2xl px-6">
          <div className="w-24 h-24 bg-[#86BC25] rounded-full flex items-center justify-center mx-auto mb-10 shadow-[0_0_50px_rgba(134,188,37,0.3)]">
            <CheckCircle2 size={48} className="text-black" />
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter">Success.</h1>
          <p className="text-xl text-gray-400 font-light leading-relaxed mb-12">Your proposal has been securely transmitted via the Real-time Cloud. A Vedartha partner will be in touch shortly.</p>
          <button onClick={() => window.location.hash = ''} className="group flex items-center space-x-4 mx-auto text-[#86BC25] font-bold text-lg hover:text-white transition-colors">
            <span>Back to digital experience</span>
            <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen flex flex-col lg:flex-row">
      <div className="lg:w-2/5 bg-black text-white p-12 lg:px-24 pt-32 lg:pt-48 flex flex-col justify-between lg:sticky lg:top-0 lg:h-screen">
        <div className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            <h1 className="text-4xl lg:text-6xl font-black mb-10 leading-[1.1] tracking-tighter uppercase">Let's build <br /> what's next.</h1>
            <p className="text-xl text-gray-400 font-light max-w-md leading-relaxed">Transform your vision into measurable impact. Start your proposal today.</p>
          </motion.div>
        </div>
      </div>

      <div className="lg:w-3/5 p-12 lg:p-32 lg:pt-48 bg-white">
        <div className="max-w-3xl">
          <div className="mb-20 flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <span className="text-5xl font-black text-black">0{step}</span>
              <div className="w-16 h-[2px] bg-gray-200">
                <motion.div initial={{ width: 0 }} animate={{ width: `${(step / 3) * 100}%` }} className="h-full bg-[#86BC25]" />
              </div>
              <span className="text-gray-400 font-bold text-sm uppercase tracking-widest">Step {step} of 3</span>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-12">
                  <h2 className="text-4xl lg:text-5xl font-black tracking-tight text-black uppercase">Service Category</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {['Audit & Assurance', 'Consulting', 'Risk Advisory', 'Tax & Legal', 'Financial Advisory', 'Other'].map((s) => (
                      <button key={s} type="button" onClick={() => setFormData({...formData, serviceLine: s})} className={`p-10 text-left border-2 transition-all duration-300 rounded-sm ${formData.serviceLine === s ? 'border-[#86BC25] bg-gray-50' : 'border-gray-100 hover:border-black'}`}>
                        <h4 className={`text-2xl font-bold ${formData.serviceLine === s ? 'text-[#86BC25]' : 'text-black'}`}>{s}</h4>
                      </button>
                    ))}
                  </div>
                  <div className="pt-12"><button type="button" disabled={!isStep1Valid} onClick={() => setStep(2)} className="bg-black text-white px-12 py-6 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-[#86BC25] hover:text-black transition-all disabled:opacity-20 shadow-xl">Continue</button></div>
                </motion.div>
              )}
              {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-12">
                  <h2 className="text-4xl lg:text-5xl font-black tracking-tight text-black uppercase">Contact Info</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <input type="text" name="firstName" required value={formData.firstName} onChange={handleChange} className="peer w-full bg-transparent border-b-2 border-gray-100 py-4 outline-none focus:border-[#86BC25] font-light text-2xl" placeholder="First Name" />
                    <input type="text" name="lastName" required value={formData.lastName} onChange={handleChange} className="peer w-full bg-transparent border-b-2 border-gray-100 py-4 outline-none focus:border-[#86BC25] font-light text-2xl" placeholder="Last Name" />
                    <input type="email" name="email" required value={formData.email} onChange={handleChange} className="peer w-full bg-transparent border-b-2 border-gray-100 py-4 outline-none focus:border-[#86BC25] font-light text-2xl md:col-span-2" placeholder="Business Email" />
                    <input type="text" name="company" required value={formData.company} onChange={handleChange} className="peer w-full bg-transparent border-b-2 border-gray-100 py-4 outline-none focus:border-[#86BC25] font-light text-2xl" placeholder="Organization" />
                  </div>
                  <div className="pt-12 flex space-x-4">
                    <button type="button" onClick={() => setStep(1)} className="px-10 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Back</button>
                    <button type="button" onClick={() => setStep(3)} className="bg-black text-white px-12 py-6 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-[#86BC25] hover:text-black transition-all shadow-xl">Continue</button>
                  </div>
                </motion.div>
              )}
              {step === 3 && (
                <motion.div key="step3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-12">
                  <h2 className="text-4xl lg:text-5xl font-black tracking-tight text-black uppercase">Project Scope</h2>
                  <textarea name="projectOverview" required rows={5} value={formData.projectOverview} onChange={handleChange} className="w-full bg-transparent border-b-2 border-gray-100 py-4 outline-none focus:border-[#86BC25] font-light text-2xl resize-none" placeholder="Project Overview" />
                  <div className="flex items-start space-x-5">
                    <input type="checkbox" id="consent" name="consent" required checked={formData.consent} onChange={handleChange} className="mt-1 w-6 h-6 accent-[#86BC25]" />
                    <label htmlFor="consent" className="text-sm text-gray-500 font-light">I acknowledge the Privacy Statement. *</label>
                  </div>
                  <div className="pt-12 flex space-x-4">
                    <button type="button" onClick={() => setStep(2)} className="px-10 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Back</button>
                    <button type="submit" className="bg-[#86BC25] text-black px-16 py-6 rounded-full font-black text-[10px] uppercase tracking-widest hover:brightness-110 transition-all shadow-2xl">Submit RFP</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RFPPage;
