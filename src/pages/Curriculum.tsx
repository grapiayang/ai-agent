import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Calendar } from 'lucide-react';
import { CURRICULUM_HERO } from '../images/assets';

const Curriculum: React.FC = () => {
  const roadmap = [
    {
      day: "Day 1-2",
      title: "AI 툴 기초 세팅 및 기획",
      desc: "Midjourney와 ChatGPT를 활용하여 타겟 분석 및 웹사이트 기획안을 1시간 만에 완성합니다.",
      items: ["AI 툴 계정 세팅 및 필수 프롬프트 익히기", "경쟁사 분석 및 차별화 기획 전략", "와이어프레임 자동 생성 실습"]
    },
    {
      day: "Day 3-4",
      title: "노코드 툴 연동 실습",
      desc: "Framer/Webflow 인터페이스를 익히고, AI가 만든 디자인을 실제 웹으로 구현합니다.",
      items: ["Framer 기초 및 레이아웃 시스템 이해", "AI 디자인 에셋(이미지, 아이콘) 추출 및 적용", "반응형 웹(PC/Tablet/Mobile) 최적화"]
    },
    {
      day: "Day 5-6",
      title: "포트폴리오 및 영업 자동화",
      desc: "나만의 에이전시 포트폴리오 사이트를 완성하고, 잠재 고객을 모으는 시스템을 구축합니다.",
      items: ["고수익을 부르는 포트폴리오 카피라이팅", "SEO(검색 최적화) 기초 세팅", "콜드메일 및 제안서 자동 생성 템플릿"]
    },
    {
      day: "Day 7",
      title: "실전 런칭 및 수익화",
      desc: "결제 시스템을 연동하고 실제 고객 응대 시뮬레이션을 통해 창업을 완료합니다.",
      items: ["PG사 연동 및 결제 페이지 구축", "고객 계약서 작성 및 법적 주의사항", "첫 수익 창출을 위한 액션 플랜"]
    }
  ];

  return (
    <div className="pt-8 pb-24">
      {/* Page Header */}
      <section className="relative h-[400px] flex items-center justify-center mb-16">
        <div className="absolute inset-0">
          <img src={CURRICULUM_HERO} alt="Curriculum" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            7일 완성 <span className="text-secondary">수익화 로드맵</span>
          </motion.h1>
          <p className="text-xl text-slate-300">제로베이스에서 시작하는 가장 빠른 에이전시 창업 코스</p>
        </div>
      </section>

      {/* Roadmap Timeline */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-secondary before:to-transparent">
          
          {roadmap.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
            >
              {/* Icon */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-secondary bg-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Calendar className="w-5 h-5 text-secondary" />
              </div>
              
              {/* Content Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-xl glass-card border-l-4 border-l-secondary hover:bg-white/5 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-accent font-bold text-lg">{step.day}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-slate-400 mb-4 text-sm leading-relaxed">{step.desc}</p>
                
                <ul className="space-y-2">
                  {step.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
          
        </div>
      </div>
    </div>
  );
};

export default Curriculum;