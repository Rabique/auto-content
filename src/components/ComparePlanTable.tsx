import React from 'react';

const FEATURES = [
  { name: "생성 제한", free: "월 10회", premium: "무제한", highlight: true },
  { name: "콘텐츠 유형", free: "기본 4종류", premium: "모든 프리미엄 템플릿", highlight: true },
  { name: "AI 품질", free: "표준 AI", premium: "고급 AI 모델", highlight: true },
  { name: "팀 협업", free: "개인 사용", premium: "팀 공유 및 협업", highlight: true },
  { name: "히스토리 저장", free: "최근 10개", premium: "무제한 저장", highlight: true },
  { name: "내보내기", free: "기본 형식", premium: "다양한 형식 지원", highlight: false },
  { name: "우선 지원", free: "일반 대기열", premium: "빠른 생성 속도", highlight: false },
  { name: "API/서드파티 연동", free: "미지원", premium: "곧 지원 예정", highlight: false },
  { name: "멀티언어 지원", free: "미지원", premium: "곧 지원 예정", highlight: false },
];

export default function ComparePlanTable() {
  return (
    <div style={{marginBottom:40}}>
      <h2 style={{textAlign:'center', fontSize:'1.5rem', marginBottom:24}}>무료 vs 프리미엄 요금제 비교</h2>

      <div style={{overflowX:'auto'}}>
        <table style={{width:'100%', borderCollapse:'collapse', background:'white', borderRadius:12, overflow:'hidden', boxShadow:'0 2px 8px rgba(0,0,0,0.1)'}}>
          <thead>
            <tr style={{background:'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color:'white'}}>
              <th style={{...thStyle, textAlign:'left'}}>기능</th>
              <th style={thStyle}>
                <div style={{fontSize:'1.2rem', fontWeight:'bold', marginBottom:4}}>무료</div>
                <div style={{fontSize:'0.9rem'}}>₩0</div>
              </th>
              <th style={{...thStyle, background:'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'}}>
                <div style={{fontSize:'1.2rem', fontWeight:'bold', marginBottom:4}}>프리미엄</div>
                <div style={{fontSize:'0.9rem'}}>₩9,900/월</div>
              </th>
            </tr>
          </thead>
          <tbody>
            {FEATURES.map((feature, index) => (
              <tr key={feature.name} style={{
                background: index % 2 === 0 ? '#fafbfc' : 'white',
                borderBottom: index === FEATURES.length - 1 ? 'none' : '1px solid #e1e5e9'
              }}>
                <td style={{...tdStyle, fontWeight:'bold', textAlign:'left'}}>
                  {feature.highlight && <span style={{color:'#ff6b35', marginRight:8}}>⭐</span>}
                  {feature.name}
                </td>
                <td style={tdStyle}>{feature.free}</td>
                <td style={{
                  ...tdStyle,
                  fontWeight: feature.highlight ? 'bold' : 'normal',
                  color: feature.highlight ? '#0052d6' : '#333',
                  background: feature.highlight ? '#f0f8ff' : 'inherit'
                }}>
                  {feature.premium}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const thStyle = {
  padding:'20px 16px',
  textAlign:'center' as const,
  fontWeight:'bold'
};

const tdStyle = {
  padding:'16px',
  textAlign:'center' as const,
  borderRight:'1px solid #e1e5e9'
};







