import React, { useState } from 'react';
import { Instagram, Youtube, BookOpen, Settings, Plus, Trash2, Edit2, X, LogOut, Save } from 'lucide-react';

// --- 초기 데이터 설정 (이 부분이 소스 코드에 직접 반영됩니다) ---
const initialProfile = {
  name: "알렉스 강우",
  bio: "디지털 크리에이터 및 AI 강사. \n50+ 세대의 디지털 전환을 돕고 \n제2의 인생을 탐구합니다. \n경기도 파주 거주.",
  imageSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" // 실제 사진 주소로 변경 가능
};

const initialLinks = [
  { id: '1', label: "인스타그램", href: "https://instagram.com", iconType: "instagram", iconBg: "bg-gradient-to-br from-purple-500 to-pink-500" },
  { id: '2', label: "유튜브", href: "https://youtube.com", iconType: "youtube", iconBg: "bg-red-600" },
  { id: '3', label: "개인 블로그", href: "https://blog.naver.com", iconType: "blog", iconBg: "bg-green-600" }
];

export default function App() {
  const [profile, setProfile] = useState(initialProfile);
  const [links, setLinks] = useState(initialLinks);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      {/* 프로필 섹션 */}
      <div className="flex flex-col items-center mb-8 w-full max-w-md">
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg mb-4">
          <img src={profile.imageSrc} alt={profile.name} className="w-full h-full object-cover" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{profile.name}</h1>
        
        {/* 소개글: 왼쪽 정렬 반영 (whitespace-pre-wrap으로 줄바꿈 유지) */}
        <p className="text-gray-600 text-left w-full px-6 whitespace-pre-wrap leading-relaxed">
          {profile.bio}
        </p>
      </div>

      {/* 링크 섹션 */}
      <div className="w-full max-w-md space-y-3">
        {links.map((link) => (
          <a
            key={link.id}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center p-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow group border border-gray-100"
          >
            <div className={`w-10 h-10 ${link.iconBg} rounded-xl flex items-center justify-center text-white mr-4`}>
              {link.iconType === 'instagram' && <Instagram size={20} />}
              {link.iconType === 'youtube' && <Youtube size={20} />}
              {link.iconType === 'blog' && <BookOpen size={20} />}
            </div>
            <span className="flex-1 font-medium text-gray-700">{link.label}</span>
            <div className="text-gray-300 group-hover:text-gray-400">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
          </a>
        ))}
      </div>
      
      <footer className="mt-12 text-gray-400 text-sm">
        © 2026 {profile.name}. All rights reserved.
      </footer>
    </div>
  );
}