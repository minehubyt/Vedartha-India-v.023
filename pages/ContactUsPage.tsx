
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Share2, Facebook, Linkedin, Mail, Twitter, ChevronDown } from 'lucide-react';

interface ContactUsPageProps {
  onSubmit?: (data: any) => Promise<void>;
}

const ContactUsPage: React.FC<ContactUsPageProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    inquiryType: '',
    firstName: '',
    lastName: '',
    email: '',
    organization: '',
    jobTitle: '',
    country: 'India',
    message: '',
    consent: false
  });
  const [isSuccess, setIsSuccess] = useState(false);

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
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center pt-24 px-6">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center max-w-lg">
          <div className="w-20 h-20 bg-[#86BC25] rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl shadow-[#86BC25]/20">
            <Mail size={32} className="text-black" />
          </div>
          <h2 className="text-4xl font-black uppercase mb-4 tracking-tighter">Transmission Successful</h2>
          <p className="text-gray-500 font-light leading-relaxed">Thank you for reaching out. Your inquiry has been routed to our global operations center and a specialist will contact you shortly.</p>
          <button onClick={() => window.location.hash = ''} className="mt-10 px-10 py-4 bg-black text-white rounded-full font-black uppercase tracking-widest text-[10px] hover:bg-[#86BC25] transition-all">Back to Home</button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <section className="bg-black min-h-[45vh] flex flex-col justify-center text-white pt-[clamp(120px,18vh,160px)] pb-16">
        <div className="container mx-auto px-[6vw] lg:px-[8vw] max-w-[1600px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <span className="text-[#86BC25] font-black uppercase tracking-[0.4em] text-[clamp(10px,1.2vw,14px)] mb-10 block">
              Who we are / Contact
            </span>
            <h1 className="text-[clamp(2.5rem,10vw,8.5rem)] font-black leading-[0.85] tracking-tighter mb-4 uppercase">
              Contact us
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="py-[clamp(4rem,10vw,8rem)]">
        <div className="container mx-auto px-[6vw] lg:px-[8vw] max-w-[1600px]">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="flex-1 max-w-4xl">
              <form onSubmit={handleSubmit} className="space-y-12">
                <div className="space-y-8">
                  <h3 className="text-[clamp(1.25rem,2.5vw,1.75rem)] font-bold border-b border-gray-100 pb-4 uppercase tracking-tight text-black">Topic and inquiry type</h3>
                  <div className="relative group">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-2">Inquiry Type *</label>
                    <div className="relative">
                      <select 
                        required
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={handleChange}
                        className="w-full bg-gray-50 border-b-2 border-gray-200 py-4 px-4 text-[16px] outline-none focus:border-[#86BC25] transition-colors appearance-none cursor-pointer text-black"
                      >
                        <option value="" disabled>Please select one</option>
                        <option value="audit">Audit & Assurance</option>
                        <option value="consulting">Consulting</option>
                        <option value="tax">Tax & Legal</option>
                        <option value="advisory">Advisory</option>
                        <option value="careers">Careers</option>
                        <option value="media">Media Inquiries</option>
                        <option value="other">Other</option>
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="space-y-8 pt-6">
                  <h3 className="text-[clamp(1.25rem,2.5vw,1.75rem)] font-bold border-b border-gray-100 pb-4 uppercase tracking-tight text-black">Professional information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-2">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">First Name *</label>
                      <input required type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full bg-gray-50 border-b-2 border-gray-200 py-4 px-4 text-[16px] outline-none focus:border-[#86BC25] transition-colors text-black" />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">Last Name *</label>
                      <input required type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full bg-gray-50 border-b-2 border-gray-200 py-4 px-4 text-[16px] outline-none focus:border-[#86BC25] transition-colors text-black" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-2">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">Email Address *</label>
                      <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-gray-50 border-b-2 border-gray-200 py-4 px-4 text-[16px] outline-none focus:border-[#86BC25] transition-colors text-black" />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">Organization *</label>
                      <input required type="text" name="organization" value={formData.organization} onChange={handleChange} className="w-full bg-gray-50 border-b-2 border-gray-200 py-4 px-4 text-[16px] outline-none focus:border-[#86BC25] transition-colors text-black" />
                    </div>
                  </div>
                </div>

                <div className="space-y-8 pt-6">
                  <h3 className="text-[clamp(1.25rem,2.5vw,1.75rem)] font-bold border-b border-gray-100 pb-4 uppercase tracking-tight text-black">Your message</h3>
                  <div className="space-y-2">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">How can we help? *</label>
                    <textarea required name="message" rows={6} value={formData.message} onChange={handleChange} className="w-full bg-gray-50 border-b-2 border-gray-200 py-4 px-4 text-[16px] outline-none focus:border-[#86BC25] transition-colors resize-none text-black" />
                  </div>
                </div>

                <div className="pt-10 space-y-8">
                   <div className="flex items-start space-x-4">
                     <input required type="checkbox" id="consent" name="consent" checked={formData.consent} onChange={handleChange} className="mt-1 w-5 h-5 accent-[#86BC25]" />
                     <label htmlFor="consent" className="text-[14px] text-gray-600 leading-relaxed">I agree to the collection and storage of my data. *</label>
                   </div>
                   <button type="submit" className="bg-[#86BC25] text-black px-16 py-4 rounded-full font-bold text-[14px] uppercase tracking-widest hover:brightness-110 transition-all shadow-xl flex items-center">
                       Submit inquiry <ChevronRight className="ml-2" size={18} />
                   </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUsPage;
