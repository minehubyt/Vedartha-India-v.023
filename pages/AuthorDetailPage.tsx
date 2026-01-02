
import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Mail, MessageCircle, ArrowLeft, ExternalLink, Globe, Award, FileText } from 'lucide-react';
import { ArticleCard } from '../types';

interface AuthorDetailPageProps {
  author: ArticleCard;
  onBack: () => void;
  onArticleClick: () => void;
}

const AuthorDetailPage: React.FC<AuthorDetailPageProps> = ({ author, onBack, onArticleClick }) => {
  return (
    <div className="bg-white min-h-screen">
      {/* Header Spacer */}
      <div className="pt-24 h-24" />

      <section className="pb-24">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          
          {/* Back Nav */}
          <button 
            onClick={onBack}
            className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-[#86BC25] mb-16 group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span>Return to article</span>
          </button>

          <div className="flex flex-col lg:flex-row gap-20 xl:gap-32">
            
            {/* Left: Author Identity */}
            <div className="lg:w-1/3">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="sticky top-32 space-y-12"
              >
                <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border-8 border-gray-50">
                  <img 
                    src={author.authorImage || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=800"} 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" 
                    alt={author.authorName} 
                  />
                </div>

                <div className="space-y-4">
                  <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none">
                    {author.authorName || 'Contributor'}
                  </h1>
                  <p className="text-lg text-[#86BC25] font-black uppercase tracking-widest">
                    {author.authorRole || 'Senior Partner'}
                  </p>
                </div>

                {/* Social Connect Block */}
                <div className="space-y-6">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Connect with contributor</h4>
                  <div className="flex flex-col space-y-4">
                    <a 
                      href={`mailto:${author.authorEmail}`} 
                      className="flex items-center justify-between p-6 bg-gray-50 rounded-2xl hover:bg-black hover:text-white transition-all group"
                    >
                      <div className="flex items-center space-x-4">
                        <Mail size={20} className="text-[#86BC25]" />
                        <span className="font-bold text-sm">Send Email</span>
                      </div>
                      <ExternalLink size={14} className="opacity-0 group-hover:opacity-100" />
                    </a>
                    <a 
                      href={author.authorLinkedin} 
                      target="_blank" 
                      className="flex items-center justify-between p-6 bg-gray-50 rounded-2xl hover:bg-[#0077B5] hover:text-white transition-all group"
                    >
                      <div className="flex items-center space-x-4">
                        <Linkedin size={20} className="text-[#86BC25]" />
                        <span className="font-bold text-sm">LinkedIn Profile</span>
                      </div>
                      <ExternalLink size={14} className="opacity-0 group-hover:opacity-100" />
                    </a>
                    <a 
                      href={`https://wa.me/${author.authorWhatsapp}`} 
                      target="_blank" 
                      className="flex items-center justify-between p-6 bg-[#25D366]/5 rounded-2xl border border-[#25D366]/20 hover:bg-[#25D366] hover:text-white transition-all group"
                    >
                      <div className="flex items-center space-x-4">
                        <MessageCircle size={20} className="text-[#25D366] group-hover:text-white" />
                        <span className="font-bold text-sm text-[#25D366] group-hover:text-white">Direct WhatsApp</span>
                      </div>
                      <ExternalLink size={14} className="opacity-0 group-hover:opacity-100" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right: Biography and Published Work */}
            <div className="lg:w-2/3 space-y-24">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-12"
              >
                <div className="space-y-6">
                  <span className="text-[#86BC25] font-black uppercase tracking-[0.4em] text-[10px]">Professional Summary</span>
                  <h2 className="text-4xl font-black uppercase tracking-tight">Biography</h2>
                  <p className="text-2xl font-light text-gray-600 leading-relaxed">
                    {author.authorName} is a globally recognized thought leader in {author.category}. With extensive experience advising Fortune 500 boards, they bridge the gap between technical innovation and commercial scalability.
                  </p>
                  <p className="text-lg text-gray-500 font-light leading-relaxed">
                    Their work has been featured in leading global strategy journals and they serve as a regular commentator on international economic forums. At Vedartha, they lead our specialized Center of Excellence for {author.category} and Emerging Markets.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12 border-t border-gray-100">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 text-[#86BC25]">
                      <Globe size={20} />
                      <span className="text-[10px] font-black uppercase tracking-widest text-black">Focus Regions</span>
                    </div>
                    <p className="text-sm font-bold">EMEA, Asia Pacific, North America</p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 text-[#86BC25]">
                      <Award size={20} />
                      <span className="text-[10px] font-black uppercase tracking-widest text-black">Core Expertise</span>
                    </div>
                    <p className="text-sm font-bold">M&A Strategy, Digital Governance, Applied AI</p>
                  </div>
                </div>
              </motion.div>

              {/* Published Feed */}
              <div className="space-y-12">
                <div className="flex items-center justify-between border-b border-gray-100 pb-6">
                  <h3 className="text-2xl font-black uppercase tracking-tight">Recent Perspectives</h3>
                  <span className="text-[10px] font-black uppercase text-gray-400">1 Publication</span>
                </div>
                
                <div 
                  onClick={onArticleClick}
                  className="group cursor-pointer bg-gray-50 p-10 rounded-2xl border border-transparent hover:border-[#86BC25] transition-all flex flex-col md:flex-row gap-10"
                >
                  <div className="md:w-1/3 aspect-[16/10] rounded-xl overflow-hidden">
                    <img src={author.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="Article Cover" />
                  </div>
                  <div className="md:w-2/3 space-y-6 flex flex-col justify-center">
                    <span className="text-[#86BC25] text-[10px] font-black uppercase tracking-widest">{author.category}</span>
                    <h4 className="text-2xl font-black uppercase leading-tight group-hover:text-[#86BC25] transition-colors">{author.title}</h4>
                    <div className="flex items-center space-x-4 text-[10px] font-black uppercase text-gray-400">
                      <FileText size={14} />
                      <span>{author.readTime || '12 Min Read'}</span>
                      <span>•</span>
                      <span>{author.publishDate || 'March 2026'}</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AuthorDetailPage;
