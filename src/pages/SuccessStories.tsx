import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, Quote } from 'lucide-react';
import { SUCCESS_HERO, PORTFOLIO_1, PORTFOLIO_2 } from '../images/assets';
import Card from '../components/UI/Card';

const SuccessStories: React.FC = () => {
  const [selectedCase, setSelectedCase] = useState<number | null>(null);

  const cases = [
    {
      id: 1,
      name: "김민수 님",
      role: "직장인 (마케터)",
      title: "주말 4시간 투자로 월 200 부수입 달성",
      content: "코딩을 전혀 몰랐지만, AI 툴을 활용해 첫 달에만 3개의 랜딩페이지 외주를 받았습니다. 퇴근 후 조금씩 작업했는데도 퀄리티가 높아 고객 만족도가 높습니다.",
      image: PORTFOLIO_1,
      stats: "월 200만원+"
    },
    {
      id: 2,
      name: "이하은 님",
      role: "디자인 전공 대학생",
      title: "작업 속도 5배 향상, 졸업 전 창업",
      content: "디자인 시안 잡는 데만 3일이 걸렸는데, 미드저니를 쓰고 나서 3시간으로 줄었습니다. 남는 시간에 영업에 집중해서 졸업 전에 제 에이전시를 차렸어요.",
      image: PORTFOLIO_2,
      stats: "제작 속도 500%↑"
    }
  ];

  const galleryImages = [
    "https://loremflickr.com/400/600/website,modern/1",
    "https://loremflickr.com/400/300/app,interface/2",
    "https://loremflickr.com/400/500/landingpage,design/3",
    "https://loremflickr.com/400/400/portfolio,creative/4",
    "https://loremflickr.com/400/600/ecommerce,shop/5",
    "https://loremflickr.com/400/300/startup,tech/6"
  ];

  return (
    <div className="pt-8 pb-24">
       <section className="relative h-[400px] flex items-center justify-center mb-16">
        <div className="absolute inset-0">
          <img src={SUCCESS_HERO} alt="Success" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            수강생 <span className="text-secondary">수익 인증</span>
          </motion.h1>
          <p className="text-xl text-slate-300">평범한 사람들이 만들어낸 놀라운 결과입니다.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Case Studies */}
        <div className="grid md:grid-cols-2 gap-8 mb-24">
          {cases.map((item) => (
            <motion.div 
              key={item.id}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedCase(item.id)}
              className="cursor-pointer"
            >
              <Card className="h-full hover:bg-white/5 transition-colors border border-white/5 hover:border-secondary/30">
                <div className="flex justify-between items-start mb-4">
                   <div>
                     <span className="text-sm text-slate-400 block mb-1">{item.role}</span>
                     <h3 className="text-xl font-bold text-white">{item.name}</h3>
                   </div>
                   <div className="bg-accent/20 px-3 py-1 rounded-full flex items-center gap-1">
                      <TrendingUp className="w-4 h-4 text-accent" />
                      <span className="text-accent font-bold text-sm">{item.stats}</span>
                   </div>
                </div>
                <h4 className="text-lg font-semibold text-secondary mb-3">{item.title}</h4>
                <p className="text-slate-400 line-clamp-2">{item.content}</p>
                <div className="mt-6 rounded-lg overflow-hidden h-48">
                  <img src={item.image} alt="Portfolio" className="w-full h-full object-cover" />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Gallery Grid (Masonry Simulation) */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-12">AI로 제작된 결과물</h2>
          <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
            {galleryImages.map((src, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="break-inside-avoid rounded-lg overflow-hidden hover:opacity-80 transition-opacity"
              >
                <img src={src} alt={`Gallery ${idx}`} className="w-full h-auto bg-slate-800" />
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedCase && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCase(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative bg-primary border border-white/10 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 shadow-2xl"
            >
              <button 
                onClick={() => setSelectedCase(null)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white"
              >
                <X size={24} />
              </button>
              
              {cases.find(c => c.id === selectedCase) && (
                <>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full bg-slate-700 flex items-center justify-center text-2xl">
                      {cases.find(c => c.id === selectedCase)?.name[0]}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold">{cases.find(c => c.id === selectedCase)?.name}</h2>
                      <p className="text-secondary">{cases.find(c => c.id === selectedCase)?.role}</p>
                    </div>
                  </div>
                  
                  <div className="mb-8 p-6 bg-white/5 rounded-xl relative">
                    <Quote className="absolute top-4 left-4 text-slate-600 w-8 h-8 opacity-50" />
                    <p className="text-lg text-slate-200 pl-8 relative z-10 leading-relaxed">
                       {cases.find(c => c.id === selectedCase)?.content}
                    </p>
                  </div>

                  <img 
                    src={cases.find(c => c.id === selectedCase)?.image} 
                    alt="Work" 
                    className="w-full rounded-lg mb-6"
                  />
                  
                  <div className="text-center">
                    <button 
                      onClick={() => setSelectedCase(null)} 
                      className="text-slate-400 hover:text-white underline"
                    >
                      닫기
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SuccessStories;