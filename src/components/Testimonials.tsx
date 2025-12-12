import React from 'react';

const TESTIMONIALS = [
  { name: "김블로거", img:'https://randomuser.me/api/portraits/women/95.jpg', text: "블로그 글이 몇 초만에 완성, 진짜 신세계!", type: '블로그' },
  { name: "이마케터", img:'https://randomuser.me/api/portraits/men/32.jpg', text: "캠페인 이메일과 소셜 글, 이제 직접 안써요!", type: '마케팅' },
  { name: "박대표", img:'https://randomuser.me/api/portraits/men/44.jpg', text: "상품설명 문구 고민 끝, 팀끼리 써보는 중입니다.", type: '이커머스' },
];

export default function Testimonials() {
  return (
    <section style={{maxWidth:950, margin:'4rem auto'}}>
      <h2 style={{textAlign:'center', fontSize:'1.3rem'}}>고객 후기</h2>
      <div style={{display:'flex', gap:28, justifyContent:'center', marginTop:16, flexWrap:'wrap'}}>
        {TESTIMONIALS.map(t => (
          <div key={t.name} style={{background:'linear-gradient(145deg,#f6faff 0%,#e7effd 100%)', borderRadius:16, boxShadow:'0 2px 12px #90cdfb22', padding:32, minWidth:250, maxWidth:350, position:'relative', display:'flex', flexDirection:'column', alignItems:'center'}}>
            <img src={t.img} alt={t.name} width={64} height={64} style={{borderRadius:'50%', marginBottom:16, boxShadow:'0 0 0 5px #ffffff99'}} />
            <div style={{fontSize:'1.1rem', marginBottom:13, color:'#0052d6', textAlign:'center', fontWeight:500}}>&ldquo;{t.text}&rdquo;</div>
            <div style={{fontWeight:'bold'}}>{t.name}</div>
            <div style={{fontSize:'0.92rem', color:'#668', marginTop:3}}>{t.type}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
