const OpenAI = require('openai');

if (!process.env.OPENAI_API_KEY || !process.env.OPENAI_API_KEY.startsWith('sk-')) {
  console.error('API 키가 없거나 유효하지 않습니다.');
  process.exit(1);
}

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function testOpenAI() {
  try {
    console.log('OpenAI API 테스트 시작...');

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: '당신은 전문 블로그 작가입니다. SEO 최적화된 고품질 블로그 콘텐츠를 작성합니다.'
        },
        {
          role: 'user',
          content: '안녕하세요라는 제목의 짧은 블로그 포스트를 작성해주세요.'
        }
      ],
      max_tokens: 100,
      temperature: 0.7,
    });

    console.log('✅ OpenAI API 호출 성공!');
    console.log('응답:', completion.choices[0]?.message?.content);

  } catch (error) {
    console.error('❌ OpenAI API 호출 실패:', error.message);
    if (error.code === 'insufficient_quota') {
      console.error('💰 OpenAI API 요금 부족');
    } else if (error.code === 'invalid_api_key') {
      console.error('🔑 잘못된 API 키');
    }
  }
}

testOpenAI();
