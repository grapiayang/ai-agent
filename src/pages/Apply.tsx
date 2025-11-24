import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Check } from 'lucide-react';
import Button from '../components/UI/Button';
import { APPLY_BG } from '../images/assets';

const Apply: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    job: '',
    goal: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, send data here
    alert("신청이 완료되었습니다!");
  };

  const progress = (step / 3) * 100;

  return (
    <div className="min-h-screen pt-20 pb-20 relative flex items-center justify-center px-4">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img src={APPLY_BG} alt="Meeting" className="w-full h-full object-cover opacity-10 blur-sm" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 to-primary"></div>
      </div>

      <div className="relative z-10 w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-4">에이전시 창업 컨설팅 신청</h1>
          <p className="text-slate-400">당신의 실행력에 AI 날개를 달아드립니다.</p>
        </div>

        {/* Form Container */}
        <div className="bg-slate-800/50 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-2xl">
          {/* Progress Bar */}
          <div className="w-full bg-slate-700 h-2 rounded-full mb-8">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="bg-secondary h-2 rounded-full"
            />
          </div>

          <form onSubmit={handleSubmit}>
            <div className="min-h-[300px]">
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <label className="block text-xl font-semibold mb-6">성함과 연락처를 알려주세요.</label>
                  <div className="space-y-4">
                    <div>
                      <span className="block text-sm text-slate-400 mb-2">이름</span>
                      <input 
                        type="text" 
                        name="name" 
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-4 text-white focus:border-secondary focus:outline-none transition-colors"
                        placeholder="홍길동"
                      />
                    </div>
                    <div>
                      <span className="block text-sm text-slate-400 mb-2">연락처</span>
                      <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange} 
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg p-4 text-white focus:border-secondary focus:outline-none transition-colors"
                        placeholder="010-0000-0000"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <label className="block text-xl font-semibold mb-6">현재 직업이 무엇인가요?</label>
                  <div className="space-y-3">
                    {['학생', '직장인', '프리랜서', '사업가', '기타'].map((opt) => (
                      <label key={opt} className={`flex items-center p-4 rounded-lg border cursor-pointer transition-all ${formData.job === opt ? 'border-secondary bg-secondary/10' : 'border-slate-700 bg-slate-900 hover:bg-slate-800'}`}>
                        <input 
                          type="radio" 
                          name="job" 
                          value={opt} 
                          checked={formData.job === opt}
                          onChange={handleChange}
                          className="mr-3 accent-secondary"
                        />
                        {opt}
                      </label>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <label className="block text-xl font-semibold mb-6">목표 월 수익은 얼마인가요?</label>
                  <input 
                    type="text" 
                    name="goal" 
                    value={formData.goal}
                    onChange={handleChange}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-4 text-white focus:border-secondary focus:outline-none transition-colors mb-4"
                    placeholder="예: 월 300만원 부수입"
                  />
                  <p className="text-slate-400 text-sm">
                    * 목표에 맞춰 맞춤형 로드맵을 제안해 드립니다.
                  </p>
                </motion.div>
              )}
            </div>

            <div className="flex justify-between mt-8">
              {step > 1 ? (
                <button 
                  type="button" 
                  onClick={prevStep}
                  className="text-slate-400 hover:text-white px-4 py-2"
                >
                  이전
                </button>
              ) : <div></div>}
              
              {step < 3 ? (
                <Button onClick={nextStep} className="px-8">
                  다음 <ChevronRight className="ml-1 w-4 h-4" />
                </Button>
              ) : (
                <Button type="submit" variant="primary" className="px-8 bg-green-600 hover:bg-green-700 border-none">
                  신청 완료 <Check className="ml-1 w-4 h-4" />
                </Button>
              )}
            </div>
          </form>
        </div>

        {/* FAQ */}
        <div className="mt-16">
           <h3 className="text-2xl font-bold mb-6 text-center">자주 묻는 질문</h3>
           <div className="space-y-4">
             <div className="bg-white/5 rounded-lg p-6">
                <h4 className="font-bold mb-2">Q. 정말 코딩을 몰라도 되나요?</h4>
                <p className="text-slate-400">A. 네, 가능합니다. 노코드 툴과 AI를 활용하면 마우스 클릭과 타이핑만으로 전문가 수준의 웹사이트를 구축할 수 있습니다. HTML/CSS 지식이 있으면 더 좋지만, 필수는 아닙니다.</p>
             </div>
             <div className="bg-white/5 rounded-lg p-6">
                <h4 className="font-bold mb-2">Q. 초기 비용은 얼마나 드나요?</h4>
                <p className="text-slate-400">A. AI 툴 구독료(약 월 5~8만원) 외에는 추가 비용이 들지 않습니다. 사무실도 필요 없이 노트북 한 대면 어디서든 시작할 수 있습니다.</p>
             </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Apply;