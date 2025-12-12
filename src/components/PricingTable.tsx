import React from 'react';

const TABLE = [
  { name: "생성 제한", free: "월 10회", premium: "무제한" },
  { name: "콘텐츠 유형", free: "4종류", premium: "모든 템플릿" },
  { name: "AI 품질", free: "일반", premium: "프리미엄 AI" },
  { name: "팀 협업", free: "불가", premium: "가능" },
  { name: "히스토리", free: "최근 10개", premium: "전체" },
  { name: "API/서드파티 연동", free: "X", premium: "O (곧 지원)" },
  { name: "멀티언어", free: "X", premium: "O (곧 지원)" },
];

export default function PricingTable() {
  return (
    <section style={{maxWidth:900, margin:'3rem auto'}}>
      <h2 style={{textAlign:'center', fontSize:'1.5rem'}}>무료 vs 프리미엄 요금제</h2>
      <table style={{width:'100%', borderCollapse:'collapse', marginTop:24}}>
        <thead>
          <tr style={{background:'#edf1fa'}}>
            <th style={thStyle}></th>
            <th style={thStyle}>무료</th>
            <th style={thStyle}>프리미엄</th>
          </tr>
        </thead>
        <tbody>
          {TABLE.map(row => (
            <tr key={row.name} style={{borderBottom:'1px solid #eee'}}>
              <td style={tdStyle}>{row.name}</td>
              <td style={tdStyle}>{row.free}</td>
              <td style={{...tdStyle, fontWeight:'bold', color:'#0052d6'}}>{row.premium}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
const thStyle = {padding:'12px 8px', borderBottom:'1.5px solid #ccc'};
const tdStyle = {padding:'12px 8px'};








