
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, ArrowRight } from 'lucide-react';
import { ArticleCard } from '../types';

const TOPICS = [
  'All Insights', 'Artificial Intelligence', 'Sustainability', 'Cloud', 'Future of Work', 
  'Cybersecurity', 'Global Economy'
];

interface InsightsPageProps {
  items?: Record<string, any>;
  onArticleClick?: (article: ArticleCard) => void;
}

const InsightsPage: React.FC<InsightsPageProps> = ({ items, onArticleClick }) => {
  const [activeTopic, setActiveTopic] = useState('All Insights');
  const insightList = items ? Object.entries(items).map(([id, val]) => ({ id, ...(val as any) })) : [];

  return (
    <div className="bg-white min-h-screen">
      <section className="relative min-h-[60vh] md:min-h-[70vh] w-full bg-black overflow-hidden flex flex-col justify-start md:justify-center pt-[70px] pb-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero" 
            className="w-full h-full object-cover opacity-60 grayscale-[0.3]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        </div>
        
        <div className="container mx-auto px-[6vw] lg:px-[8vw] relative z-10 max-w-[1800px] mt-[clamp(2rem,6vh,4rem)]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <span className="inline-block bg-[#86BC25] text-black text-[clamp(10px,1.2vw,14px)] font-black uppercase tracking-[0.3em] px-4 py-1 mb-6">
              Perspective
            </span>
            <h1 className="text-[clamp(2.5rem,8vw,5.5rem)] font-black leading-[0.9] tracking-tighter mb-6 uppercase">
              The Insight <br /> Journal
            </h1>
            <p className="text-gray-300 text-[clamp(1.1rem,1.8vw,1.4rem)] font-light mb-8 max-w-2xl leading-relaxed">
              Global perspectives delivered in high-fidelity. Discover the strategies defining the future.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="sticky top-[70px] z-[150] bg-white border-y border-gray-100 shadow-sm">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px] flex items-center justify-between">
          <div className="flex items-center space-x-8 overflow-x-auto no-scrollbar py-6 pr-10">
            {TOPICS.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setActiveTopic(topic)}
                className={`whitespace-nowrap text-[10px] font-black uppercase tracking-[0.2em] transition-all relative py-1 ${
                  activeTopic === topic ? 'text-[#86BC25]' : 'text-gray-400 hover:text-black'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="py-24 bg-gray-50/30">
        <div className="container mx-auto px-6 lg:px-[8vw] max-w-[1800px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {insightList.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => onArticleClick?.(item)}
                className="bg-white rounded-sm border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col group cursor-pointer overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={item.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                  <div className="absolute top-6 left-6"><span className="bg-black/90 backdrop-blur-md text-white text-[9px] font-black uppercase tracking-widest px-3 py-1">{item.category}</span></div>
                </div>
                <div className="p-10 flex flex-col flex-1">
                  <h3 className="text-2xl font-black tracking-tight group-hover:text-[#86BC25] transition-colors mb-4 uppercase leading-tight">{item.title}</h3>
                  <p className="text-sm text-gray-500 font-light leading-relaxed mb-8">{item.description}</p>
                  <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[9px] font-black uppercase tracking-widest">Read Article</span>
                      {item.authorName && <span className="text-[9px] text-[#86BC25] font-bold uppercase mt-1">By {item.authorName}</span>}
                    </div>
                    <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
            {insightList.length === 0 && (
              <div className="lg:col-span-3 text-center py-20 bg-white border border-dashed border-gray-200 rounded-3xl">
                <p className="text-gray-400 font-light italic">No dynamic insights available. Login as partner to add content.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default InsightsPage;
