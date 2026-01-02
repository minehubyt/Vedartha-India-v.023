
import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Share2, Bookmark, Clock, ArrowLeft, FileText, Linkedin, Mail, MessageCircle, ExternalLink } from 'lucide-react';
import { ArticleCard } from '../types';

interface InsightPostPageProps {
  onBack: () => void;
  onAuthorClick: (authorData: any) => void;
  article: ArticleCard;
}

const InsightPostPage: React.FC<InsightPostPageProps> = ({ onBack, onAuthorClick, article }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <div className="bg-white min-h-screen">
      <motion.div className="fixed top-0 left-0 right-0 h-1.5 bg-[#86BC25] z-[300] origin-left" style={{ scaleX }} />

      {/* Breadcrumbs */}
      <div className="bg-white pt-24 pb-4">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <nav className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-gray-400">
            <button onClick={onBack} className="hover:text-black transition-colors">Insights</button>
            <span>/</span>
            <span className="text-black">{article.category}</span>
          </nav>
        </div>
      </div>

      {/* Hero Header */}
      <section className="bg-black text-white py-16 md:py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px] relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <span className="inline-block bg-[#86BC25] text-black text-[10px] font-black uppercase tracking-[0.3em] px-4 py-1 mb-10">
              {article.category}
            </span>
            <h1 className="text-[clamp(2.5rem,6vw,5.5rem)] font-black leading-[1.05] tracking-tighter mb-12 uppercase">
              {article.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-10">
              <div className="flex items-center space-x-3">
                <Clock size={16} className="text-[#86BC25]" />
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{article.readTime || '12 Min Read'}</span>
              </div>
              <div className="h-4 w-[1px] bg-white/20 hidden md:block" />
              <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                Published: {article.publishDate || 'March 2026'}
              </div>
            </div>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#86BC25]/5 blur-[150px] pointer-events-none" />
      </section>

      {/* Main Content Layout */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="flex flex-col lg:flex-row gap-16 xl:gap-24">
            
            {/* Left Column: Article Body */}
            <div className="flex-1 lg:max-w-4xl">
              {/* Optional PDF Flash Button */}
              {article.pdfUrl && (
                <motion.a 
                  href={article.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  className="inline-flex items-center space-x-4 bg-gray-50 border-l-4 border-[#86BC25] p-6 mb-12 group hover:bg-[#86BC25]/5 transition-all w-full md:w-auto"
                >
                  <div className="w-12 h-12 bg-black text-[#86BC25] rounded-full flex items-center justify-center">
                    <FileText size={20} />
                  </div>
                  <div>
                    <span className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Full Report Available</span>
                    <span className="text-lg font-black uppercase tracking-tighter text-black group-hover:text-[#86BC25] transition-colors">Read Full Article (PDF)</span>
                  </div>
                </motion.a>
              )}

              <div className="prose prose-lg max-w-none text-gray-700 font-light leading-relaxed space-y-8">
                <p className="text-2xl font-normal text-black italic border-b border-gray-100 pb-10 mb-10">
                  {article.description}
                </p>
                <p>
                  As organizations navigate an increasingly complex global landscape, the role of leadership in driving structural change has never been more critical. Traditional models of top-down orchestration are giving way to more agile, data-informed frameworks that prioritize resilience and speed.
                </p>
                <div className="my-16 aspect-video rounded-sm overflow-hidden bg-gray-100">
                  <img src={article.imageUrl} className="w-full h-full object-cover" alt="Article Visual" />
                </div>
                <h3 className="text-3xl font-black uppercase tracking-tight text-black mt-16">The Strategic Imperative</h3>
                <p>
                  Transitioning to a dynamic business model requires a radical reassessment of existing systems. We are seeing a trend where leading firms are not just "fixing" their technology debt, but are re-architecting their entire operations around a core of applied intelligence.
                </p>
              </div>

              {/* Bottom Sharing */}
              <div className="mt-20 pt-10 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Share This:</span>
                  <div className="flex items-center space-x-4">
                    <button className="text-gray-400 hover:text-[#86BC25] transition-colors"><Linkedin size={20} /></button>
                    <button className="text-gray-400 hover:text-[#86BC25] transition-colors"><Share2 size={20} /></button>
                    <button className="text-gray-400 hover:text-[#86BC25] transition-colors"><Mail size={20} /></button>
                  </div>
                </div>
                <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest hover:text-[#86BC25] transition-colors">
                  <Bookmark size={18} />
                  <span>Save For Later</span>
                </button>
              </div>
            </div>

            {/* Right Column: Author Sidebar */}
            <aside className="lg:w-[350px]">
              <div className="sticky top-32 space-y-12">
                
                {/* Author Block */}
                <div className="bg-gray-50 p-10 border border-gray-100 rounded-sm">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400 mb-8">About the Author</h4>
                  <div 
                    onClick={() => onAuthorClick(article)}
                    className="group cursor-pointer"
                  >
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-lg">
                        <img 
                          src={article.authorImage || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"} 
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                          alt={article.authorName} 
                        />
                      </div>
                      <div>
                        <span className="block font-black text-lg leading-tight uppercase group-hover:text-[#86BC25] transition-colors">{article.authorName || 'Vedartha Contributor'}</span>
                        <span className="block text-[10px] text-gray-500 uppercase font-bold tracking-widest mt-1">{article.authorRole || 'Senior Partner'}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 font-light leading-relaxed mb-6">
                      Specializing in business transformation and global strategy with over 15 years of industry experience.
                    </p>
                    <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-[0.2em] text-black border-b-2 border-black pb-1 group-hover:border-[#86BC25] group-hover:text-[#86BC25] transition-all">
                      <span>View Full Profile</span>
                      <ExternalLink size={12} />
                    </button>
                  </div>
                </div>

                {/* Connect */}
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Connect</h4>
                  <div className="grid grid-cols-3 gap-2">
                    <a href={`mailto:${article.authorEmail}`} className="flex items-center justify-center py-4 bg-white border border-gray-100 hover:bg-[#86BC25] hover:text-white transition-all rounded-sm"><Mail size={18} /></a>
                    <a href={article.authorLinkedin} target="_blank" className="flex items-center justify-center py-4 bg-white border border-gray-100 hover:bg-[#86BC25] hover:text-white transition-all rounded-sm"><Linkedin size={18} /></a>
                    <a href={`https://wa.me/${article.authorWhatsapp}`} target="_blank" className="flex items-center justify-center py-4 bg-white border border-gray-100 hover:bg-[#25D366] hover:text-white transition-all rounded-sm"><MessageCircle size={18} /></a>
                  </div>
                </div>

                {/* Newsletter Box */}
                <div className="bg-black text-white p-10 rounded-sm">
                  <h4 className="text-[10px] font-black uppercase tracking-widest mb-6 text-[#86BC25]">Stay Informed</h4>
                  <p className="text-sm font-light mb-8 opacity-80 leading-relaxed">Join 50,000+ executives who receive our bi-weekly strategy journal.</p>
                  <input type="email" placeholder="Business Email" className="w-full bg-white/10 border-b border-white/20 p-4 text-xs mb-4 focus:border-[#86BC25] outline-none transition-all" />
                  <button className="w-full bg-[#86BC25] text-black py-4 rounded-full font-black text-[10px] uppercase tracking-widest hover:brightness-110 transition-all">Subscribe Now</button>
                </div>

              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InsightPostPage;
