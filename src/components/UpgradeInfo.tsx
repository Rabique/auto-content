import React from 'react';

const BENEFITS = [
  {
    icon: '⚡',
    title: '무제한 생성',
    desc: '월 10회 제한 없이 모든 콘텐츠를 생성하세요'
  },
  {
    icon: '🎨',
    title: '프리미엄 템플릿',
    desc: '전문가가 검증한 고품질 템플릿 사용'
  },
  {
    icon: '🤝',
    title: '팀 협업',
    desc: '팀원들과 콘텐츠를 공유하고 협업하세요'
  },
  {
    icon: '📊',
    title: '상세 분석',
    desc: '생성된 콘텐츠의 성과를 분석하세요'
  },
  {
    icon: '🌐',
    title: '멀티언어 지원',
    desc: '영어, 일본어 등 다국어 콘텐츠 생성'
  },
  {
    icon: '🔌',
    title: 'API 연동',
    desc: '외부 서비스와의 원활한 연동'
  }
];

export default function UpgradeInfo() {
  return (
    <div style={{marginBottom:40}}>
      <div style={{textAlign:'center', marginBottom:32}}>
        <h2 style={{fontSize:'1.5rem', marginBottom:8}}>프리미엄으로 업그레이드하세요</h2>
        <p style={{color:'#666', fontSize:'1.1rem'}}>
          더 많은 기능과 무제한 생성으로 콘텐츠 제작을 혁신하세요
        </p>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(300px, 1fr))', gap:24}}>
        {BENEFITS.map((benefit, index) => (
          <div key={index} style={{
            padding:24,
            background:'linear-gradient(135deg, #f8faff 0%, #f0f4ff 100%)',
            borderRadius:16,
            border:'1px solid #e8f0ff',
            display:'flex',
            alignItems:'center',
            gap:16
          }}>
            <div style={{fontSize:'2rem'}}>{benefit.icon}</div>
            <div>
              <h3 style={{marginBottom:4, fontSize:'1.1rem', fontWeight:'bold'}}>
                {benefit.title}
              </h3>
              <p style={{color:'#666', fontSize:'0.9rem'}}>
                {benefit.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}







