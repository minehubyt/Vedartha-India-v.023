
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, Share2, Facebook, Linkedin, Mail, Twitter, 
  ChevronDown, Upload, FileText, CheckCircle2, ArrowRight, 
  ArrowLeft, X, Paperclip 
} from 'lucide-react';

interface RFPPageProps {
  onSubmit?: (data: any) => Promise<void>;
}

const COUNTRIES = [
  'United States', 'United Kingdom', 'India', 'Canada', 'Australia', 
  'Germany', 'France', 'Singapore', 'United Arab Emirates', 'Japan', 
  'China', 'Brazil', 'Mexico', 'South Africa', 'Switzerland'
];

const RFPPage: React.FC<RFPPageProps> = ({ onSubmit }) => {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setIsUploading(true);
      // Simulate upload delay
      setTimeout(() => {
        // Fix: Explicitly type the file object to resolve 'unknown' type error in map callback
        const newFileNames = Array.from(files).map((f: File) => f.name);
        setUploadedFiles(prev => [...prev, ...newFileNames]);
        setIsUploading(false);
      }, 1000);
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      // Ensure we pass all relevant data, including simulated document names
      await onSubmit({
        ...formData,
        supportingDocuments: uploadedFiles,
        submittedAt: new Date().toISOString()
      });
    }
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isStep1Valid = formData.serviceLine && (formData.serviceLine !== 'Other' || formData.otherService.trim() !== '');
  const isStep2Valid = formData.firstName && formData.lastName && formData.email && formData.company && formData.country;

  if (isSubmitted) {
    return (
      <div className="bg-black min-h-screen flex items-center justify-center pt-20">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-2xl px-6">
          <div className="w-24 h-24 bg-[#86BC25] rounded-full flex items-center justify-center mx-auto mb-10 shadow-[0_0_50px_rgba(134,188,37,0.3)]">
            <CheckCircle2 size={48} className="text-black" />
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter">Success.</h1>
          <p className="text-xl text-gray-400 font-light leading-relaxed mb-12">Your proposal has been securely transmitted via the Real-time Cloud. A Vedartha partner will be in touch shortly to discuss your requirements.</p>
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
            <p className="text-xl text-gray-400 font-light max-w-md leading-relaxed">Transform your vision into measurable impact. Start your proposal today and leverage our global expertise.</p>
          </motion.div>
        </div>
        <div className="hidden lg:block pb-12">
          <div className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500">Vedartha Global RFP Portal</div>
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
                      <button 
                        key={s} 
                        type="button" 
                        onClick={() => setFormData({...formData, serviceLine: s})} 
                        className={`p-10 text-left border-2 transition-all duration-300 rounded-sm ${formData.serviceLine === s ? 'border-[#86BC25] bg-gray-50' : 'border-gray-100 hover:border-black'}`}
                      >
                        <h4 className={`text-2xl font-bold ${formData.serviceLine === s ? 'text-[#86BC25]' : 'text-black'}`}>{s}</h4>
                      </button>
                    ))}
                  </div>
                  {formData.serviceLine === 'Other' && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                      <input 
                        type="text" 
                        name="otherService" 
                        placeholder="Please specify service" 
                        value={formData.otherService} 
                        onChange={handleChange}
                        className="w-full bg-transparent border-b-2 border-gray-100 py-4 outline-none focus:border-[#86BC25] font-light text-2xl"
                      />
                    </motion.div>
                  )}
                  <div className="pt-12">
                    <button 
                      type="button" 
                      disabled={!isStep1Valid} 
                      onClick={() => setStep(2)} 
                      className="bg-black text-white px-12 py-6 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-[#86BC25] hover:text-black transition-all disabled:opacity-20 shadow-xl"
                    >
                      Continue
                    </button>
                  </div>
                </motion.div>
              )}
              {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-12">
                  <h2 className="text-4xl lg:text-5xl font-black tracking-tight text-black uppercase">Contact Info</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">First Name</label>
                      <input type="text" name="firstName" required value={formData.firstName} onChange={handleChange} className="peer w-full bg-transparent border-b-2 border-gray-100 py-4 outline-none focus:border-[#86BC25] font-light text-2xl" placeholder="E.g. John" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Last Name</label>
                      <input type="text" name="lastName" required value={formData.lastName} onChange={handleChange} className="peer w-full bg-transparent border-b-2 border-gray-100 py-4 outline-none focus:border-[#86BC25] font-light text-2xl" placeholder="E.g. Doe" />
                    </div>
                    <div className="md:col-span-2 space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Business Email</label>
                      <input type="email" name="email" required value={formData.email} onChange={handleChange} className="peer w-full bg-transparent border-b-2 border-gray-100 py-4 outline-none focus:border-[#86BC25] font-light text-2xl" placeholder="john.doe@company.com" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Organization</label>
                      <input type="text" name="company" required value={formData.company} onChange={handleChange} className="peer w-full bg-transparent border-b-2 border-gray-100 py-4 outline-none focus:border-[#86BC25] font-light text-2xl" placeholder="Company Name" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Country / Region</label>
                      <div className="relative">
                        <select 
                          name="country" 
                          required 
                          value={formData.country} 
                          onChange={handleChange} 
                          className="peer w-full bg-transparent border-b-2 border-gray-100 py-4 outline-none focus:border-[#86BC25] font-light text-2xl appearance-none pr-10"
                        >
                          {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                  <div className="pt-12 flex space-x-4">
                    <button type="button" onClick={() => setStep(1)} className="px-10 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Back</button>
                    <button 
                      type="button" 
                      disabled={!isStep2Valid}
                      onClick={() => setStep(3)} 
                      className="bg-black text-white px-12 py-6 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-[#86BC25] hover:text-black transition-all disabled:opacity-20 shadow-xl"
                    >
                      Continue
                    </button>
                  </div>
                </motion.div>
              )}
              {step === 3 && (
                <motion.div key="step3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-12">
                  <h2 className="text-4xl lg:text-5xl font-black tracking-tight text-black uppercase">Project Scope</h2>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Overview of your request</label>
                    <textarea name="projectOverview" required rows={5} value={formData.projectOverview} onChange={handleChange} className="w-full bg-transparent border-b-2 border-gray-100 py-4 outline-none focus:border-[#86BC25] font-light text-2xl resize-none" placeholder="How can we help?" />
                  </div>

                  {/* Supporting Documents Section */}
                  <div className="space-y-6">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Supporting Documents (Optional)</label>
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-gray-200 rounded-3xl p-10 text-center hover:border-[#86BC25] hover:bg-gray-50 transition-all cursor-pointer group"
                    >
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileUpload} 
                        className="hidden" 
                        multiple 
                      />
                      {isUploading ? (
                        <div className="flex flex-col items-center">
                          <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                            <Upload className="text-[#86BC25] mb-4" size={32} />
                          </motion.div>
                          <span className="text-sm text-gray-500 font-bold">Scanning files...</span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center">
                          <Upload className="text-gray-300 group-hover:text-[#86BC25] mb-4 transition-colors" size={32} />
                          <span className="text-lg font-bold text-gray-400 group-hover:text-black transition-colors">Click to upload or drag & drop</span>
                          <span className="text-xs text-gray-300 mt-2">PDF, DOCX, XLSX (Max 10MB per file)</span>
                        </div>
                      )}
                    </div>

                    {uploadedFiles.length > 0 && (
                      <div className="space-y-3">
                        {uploadedFiles.map((fileName, idx) => (
                          <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                            <div className="flex items-center space-x-3">
                              <Paperclip size={16} className="text-[#86BC25]" />
                              <span className="text-sm font-bold text-gray-700">{fileName}</span>
                            </div>
                            <button 
                              type="button" 
                              onClick={() => removeFile(idx)}
                              className="text-gray-400 hover:text-red-500 transition-colors"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-start space-x-5">
                    <input type="checkbox" id="consent" name="consent" required checked={formData.consent} onChange={handleChange} className="mt-1 w-6 h-6 accent-[#86BC25]" />
                    <label htmlFor="consent" className="text-sm text-gray-500 font-light">
                      I acknowledge that my data will be handled in accordance with the <span className="text-black font-bold">Vedartha Privacy Statement</span>. I am aware that I may be contacted regarding this request. *
                    </label>
                  </div>
                  
                  <div className="pt-12 flex space-x-4">
                    <button type="button" onClick={() => setStep(2)} className="px-10 py-5 text-[10px] font-black uppercase tracking-widest text-gray-400">Back</button>
                    <button 
                      type="submit" 
                      disabled={!formData.consent || !formData.projectOverview}
                      className="bg-[#86BC25] text-black px-16 py-6 rounded-full font-black text-[10px] uppercase tracking-widest hover:brightness-110 transition-all shadow-2xl disabled:opacity-30"
                    >
                      Submit RFP
                    </button>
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
