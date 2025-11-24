import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import { TOOLS_HERO, TOOL_MIDJOURNEY, TOOL_CHATGPT } from '../images/assets';
import { Image, MessageSquare, Layout } from 'lucide-react';

const Tools: React.FC = () => {
  return (
    <div className="pt-8 pb-24">
      <section className="relative h-[300px] flex items-center justify-center mb-16 overflow-hidden">
        <div className="absolute inset-0">
          <img src={TOOLS_HERO} alt="Tools" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/50 to-primary"></div>
        </div>
        <div className="relative z-10 text-center max-w-2xl px-4">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            우리가 사용하는 <span className="text-accent">AI 기술 스택</span>
          </motion.h1>
          <p className="text-slate-300">최고의 효율을 내기 위해 검증된 툴만 엄선했습니다.</p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* Tool 1 */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-blue-500/20 rounded-lg">
                <Image className="w-6 h-6 text-blue-400" />
              </div>
              <h2 className="text-3xl font-bold">Midjourney V6</h2>
            </div>
            <h3 className="text-xl text-secondary mb-4">디자이너 없이 고퀄리티 에셋 생성</h3>
            <p className="text-slate-400 mb-6 leading-relaxed">
              더 이상 스톡 이미지를 구매하거나 디자이너에게 의뢰할 필요가 없습니다. 
              단 몇 줄의 프롬프트로 웹사이트 배너, 아이콘, 일러스트레이션을 초고화질로 생성합니다.
            </p>
            <ul className="space-y-2 mb-8 text-slate-300">
              <li>• 실사/일러스트/3D 등 모든 스타일 구현</li>
              <li>• 웹사이트 레이아웃 영감 얻기</li>
              <li>• 상업적 이용 가능한 저작권 확보</li>
            </ul>
          </motion.div>
          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="rounded-xl overflow-hidden border border-white/10 shadow-2xl shadow-blue-900/20"
          >
            <img src={TOOL_MIDJOURNEY} alt="Midjourney Interface" className="w-full h-full object-cover" />
          </motion.div>
        </div>

        {/* Tool 2 */}
        <div className="grid md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="md:order-1 rounded-xl overflow-hidden border border-white/10 shadow-2xl shadow-green-900/20"
          >
            <img src={TOOL_CHATGPT} alt="ChatGPT Interface" className="w-full h-full object-cover" />
          </motion.div>
          <motion.div
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="md:order-2"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-green-500/20 rounded-lg">
                <MessageSquare className="w-6 h-6 text-green-400" />
              </div>
              <h2 className="text-3xl font-bold">ChatGPT-4o</h2>
            </div>
            <h3 className="text-xl text-secondary mb-4">고객을 설득하는 카피라이팅</h3>
            <p className="text-slate-400 mb-6 leading-relaxed">
              기획부터 마케팅 문구까지. GPT-4o가 전문 마케터 수준의 카피를 3초 만에 작성해줍니다.
              SEO에 최적화된 블로그 글쓰기부터 랜딩페이지 설득 논리 구조까지 설계합니다.
            </p>
            <ul className="space-y-2 mb-8 text-slate-300">
              <li>• 랜딩페이지 헤드라인/본문 작성</li>
              <li>• 이메일 마케팅 자동화 스크립트</li>
              <li>• 코드 디버깅 및 커스텀 스크립트 작성</li>
            </ul>
          </motion.div>
        </div>

        {/* Tool 3 */}
        <div className="text-center max-w-4xl mx-auto">
           <div className="inline-flex p-3 bg-purple-500/20 rounded-lg mb-6">
              <Layout className="w-8 h-8 text-purple-400" />
           </div>
           <h2 className="text-3xl font-bold mb-6">Framer & Webflow</h2>
           <p className="text-lg text-slate-400 mb-10">
             "코딩 없이 드래그 앤 드롭으로."<br/>
             디자인 툴을 다루듯 웹사이트를 만들고, 버튼 한 번으로 전 세계에 배포합니다.
             반응형 웹은 기본, 화려한 인터랙션까지 구현 가능합니다.
           </p>
           
           <div className="grid md:grid-cols-3 gap-6">
             <Card className="text-left">
                <h4 className="font-bold text-white mb-2">시각적 개발</h4>
                <p className="text-sm text-slate-400">코드를 보지 않고 디자인 캔버스에서 직접 사이트를 구축합니다.</p>
             </Card>
             <Card className="text-left">
                <h4 className="font-bold text-white mb-2">CMS 내장</h4>
                <p className="text-sm text-slate-400">블로그, 포트폴리오 등 동적인 콘텐츠 관리가 매우 쉽습니다.</p>
             </Card>
             <Card className="text-left">
                <h4 className="font-bold text-white mb-2">SEO 최적화</h4>
                <p className="text-sm text-slate-400">구글 검색 엔진에 최적화된 사이트 구조를 자동으로 생성합니다.</p>
             </Card>
           </div>
        </div>

        <div className="text-center pt-12">
          <Button to="/apply" variant="primary" className="text-lg px-8 py-3">
             이 모든 툴 배우러 가기
          </Button>
        </div>

      </div>
    </div>
  );
};

export default Tools;