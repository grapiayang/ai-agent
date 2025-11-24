import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, DollarSign, Zap } from 'lucide-react';
import Button from '../components/UI/Button';
import Card from '../components/UI/Card';
import { HERO_BG, FEATURE_ICON_1, FEATURE_ICON_2 } from '../images/assets';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 z-0">
          <img 
            src={HERO_BG} 
            alt="Futuristic AI Background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/50 to-primary"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium text-secondary bg-secondary/10 rounded-full border border-secondary/20 backdrop-blur-sm">
              AI AGENCY REVOLUTION
            </span>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 tracking-tight">
              코딩 몰라도 OK.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">
                AI로 시작하는 1인 웹 에이전시
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              제작 시간 80% 단축, 마진율 90%.<br className="md:hidden"/> 당신도 1주일이면 창업할 수 있습니다.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button to="/apply" className="w-full sm:w-auto text-lg px-8 py-4">
                무료 공략집 다운로드 <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button to="/curriculum" variant="outline" className="w-full sm:w-auto text-lg px-8 py-4">
                커리큘럼 확인하기
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="py-24 bg-primary relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                기존의 웹 에이전시,<br />
                <span className="text-slate-400">무엇이 문제일까요?</span>
              </h2>
              <div className="space-y-6">
                {[
                  { icon: Clock, text: "복잡한 코딩과 긴 제작 기간 (평균 3주)" },
                  { icon: DollarSign, text: "외주 인력 비용으로 인한 낮은 수익률" },
                  { icon: Zap, text: "수정 요청마다 발생하는 추가 공수" }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 rounded-lg bg-white/5 border border-white/5">
                    <div className="bg-red-500/10 p-3 rounded-full">
                      <item.icon className="text-red-400 w-6 h-6" />
                    </div>
                    <span className="text-slate-200 text-lg">{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-secondary to-accent opacity-20 blur-3xl rounded-full"></div>
              <Card className="relative border-secondary/30 bg-secondary/5">
                <h3 className="text-2xl font-bold text-secondary mb-6">AI 에이전시의 혁신</h3>
                <ul className="space-y-6">
                  <li className="flex items-start gap-3">
                    <div className="mt-1 bg-secondary/20 p-1 rounded-full">
                      <ArrowRight className="w-4 h-4 text-secondary" />
                    </div>
                    <div>
                      <strong className="block text-white text-lg">프롬프트 한 줄로 디자인 완성</strong>
                      <p className="text-slate-400">Midjourney V6로 시안 제작 시간 10분 컷</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1 bg-secondary/20 p-1 rounded-full">
                      <ArrowRight className="w-4 h-4 text-secondary" />
                    </div>
                    <div>
                      <strong className="block text-white text-lg">자동 코드 생성 & 노코드 연동</strong>
                      <p className="text-slate-400">Framer, Webflow로 개발자 없이 배포까지</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1 bg-secondary/20 p-1 rounded-full">
                      <ArrowRight className="w-4 h-4 text-secondary" />
                    </div>
                    <div>
                      <strong className="block text-white text-lg">90% 이상의 압도적 마진율</strong>
                      <p className="text-slate-400">혼자서 모든 공정을 처리하는 1인 기업 최적화</p>
                    </div>
                  </li>
                </ul>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Summary */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-16">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">
              AI 자동화 프로세스
            </span>로<br />
            누구나 시작할 수 있습니다.
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card delay={0.1} className="hover:border-secondary/50 transition-colors">
              <div className="h-48 mb-6 overflow-hidden rounded-lg">
                <img src={FEATURE_ICON_1} alt="Coding" className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"/>
              </div>
              <h3 className="text-xl font-bold mb-3">No-Code 전략</h3>
              <p className="text-slate-400">
                복잡한 HTML/CSS 없이 드래그 앤 드롭과 AI 어시스턴트만으로 전문가급 웹사이트를 구축합니다.
              </p>
            </Card>
            <Card delay={0.2} className="hover:border-accent/50 transition-colors">
              <div className="h-48 mb-6 overflow-hidden rounded-lg">
                <img src={FEATURE_ICON_2} alt="Startup" className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"/>
              </div>
              <h3 className="text-xl font-bold mb-3">초고속 런칭</h3>
              <p className="text-slate-400">
                기획부터 디자인, 개발, 배포까지. 기존 3주 걸리던 작업을 단 3일로 단축시키는 비법을 공개합니다.
              </p>
            </Card>
            <Card delay={0.3} className="hover:border-secondary/50 transition-colors">
              <div className="h-48 mb-6 overflow-hidden rounded-lg bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                <DollarSign className="w-20 h-20 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3">수익화 시스템</h3>
              <p className="text-slate-400">
                단순 제작 기술을 넘어, 클라이언트를 설득하고 높은 단가를 받는 영업 자동화 노하우를 전수합니다.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/10 to-accent/10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-bold mb-8">지금 바로 변화를 시작하세요</h2>
          <p className="text-xl text-slate-300 mb-10">
            망설이는 동안에도 AI 기술은 발전하고 있습니다.<br />
            가장 빠르게 선점하는 사람이 시장을 주도합니다.
          </p>
          <Button to="/apply" className="text-lg px-10 py-4 shadow-lg shadow-secondary/20">
            지금 시작하기
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;