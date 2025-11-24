import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Github, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
                <Zap className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">
                AI AGENCY
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              AI 기술을 활용해 누구나 1인 에이전시를 창업할 수 있도록 돕습니다.
              코딩 없는 웹 제작의 혁신을 경험하세요.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Sitemap</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/curriculum" className="hover:text-secondary transition-colors">커리큘럼</Link></li>
              <li><Link to="/tools" className="hover:text-secondary transition-colors">AI 툴 소개</Link></li>
              <li><Link to="/success" className="hover:text-secondary transition-colors">성공 사례</Link></li>
              <li><Link to="/apply" className="hover:text-secondary transition-colors">컨설팅 신청</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-secondary transition-colors">이용약관</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">개인정보처리방침</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">환불 규정</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>contact@aiagency.com</li>
              <li>02-1234-5678</li>
              <li>서울 강남구 테헤란로 123</li>
            </ul>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-slate-400 hover:text-secondary transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-secondary transition-colors"><Github size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-secondary transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 text-center text-slate-500 text-sm">
          © {new Date().getFullYear()} AI Web Agency. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;