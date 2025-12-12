import OpenAI from 'openai';

// 초기화 시점에 환경변수를 확인하지 않고, 실제 사용 시점에 확인
let openai: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  if (!openai) {
    console.log('OpenAI 클라이언트 초기화 시도...');

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      console.error('❌ OPENAI_API_KEY 환경변수가 설정되지 않았습니다.');
      throw new Error('OPENAI_API_KEY가 설정되지 않았습니다. .env.local 파일에 실제 OpenAI API 키를 설정해주세요.');
    }

    if (!apiKey.startsWith('sk-')) {
      console.error('❌ OPENAI_API_KEY가 올바른 형식(sk-로 시작)이 아닙니다.');
      throw new Error('OPENAI_API_KEY가 올바른 형식으로 설정되지 않았습니다.');
    }

    console.log('✅ OpenAI API 키 검증 통과, 클라이언트 생성');
    openai = new OpenAI({ apiKey });
  }

  return openai;
}

export interface BlogGenerationParams {
  title: string;
  keywords: string[];
  tone: string;
  length: 'short' | 'medium' | 'long';
}

export interface SocialGenerationParams {
  topic: string;
  mood: string;
  platform: 'instagram' | 'twitter' | 'facebook' | 'linkedin';
}

export interface EmailGenerationParams {
  purpose: string;
  targetAudience: string;
  tone: string;
  callToAction?: string;
}

export interface ProductGenerationParams {
  productName: string;
  features: string[];
  targetAudience?: string;
  tone: string;
}

const LENGTH_GUIDELINES = {
  short: '약 600-800자 정도로 간결하게',
  medium: '약 1200-1500자 정도로 적절한 길이로',
  long: '약 2000-2500자 정도로 상세하게'
};

const TONE_GUIDELINES = {
  professional: '전문적이고 신뢰할 수 있는 톤으로',
  casual: '친근하고 대화체로',
  educational: '교육적이고 설명 중심으로',
  persuasive: '설득력 있고 매력적으로',
  enthusiastic: '열정적이고 긍정적으로'
};

const PLATFORM_GUIDELINES = {
  instagram: '인스타그램 스타일로 이모지와 해시태그를 적절히 사용',
  twitter: '트위터 스타일로 280자 이내로 간결하게',
  facebook: '페이스북 스타일로 친근하고 공유하기 좋은 형식으로',
  linkedin: '링크드인 스타일로 전문적이고 네트워킹에 적합하게'
};

export async function generateBlogContent(params: BlogGenerationParams): Promise<string> {
  const { title, keywords, tone, length } = params;

  const prompt = `다음 요구사항에 맞춰서 한국어 블로그 포스트를 작성해주세요:

제목: ${title}
키워드: ${keywords.join(', ')}
스타일: ${TONE_GUIDELINES[tone as keyof typeof TONE_GUIDELINES]}
길이: ${LENGTH_GUIDELINES[length]}

요구사항:
1. SEO에 최적화된 구조로 작성 (H1, H2, H3 태그 사용)
2. 키워드를 자연스럽게 포함
3. 읽기 쉽고 유익한 내용
4. 결론으로 마무리
5. 한국어로 작성

블로그 포스트를 작성해주세요.`;

  try {
    const client = getOpenAIClient();
    const completion = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: '당신은 전문 블로그 작가입니다. SEO 최적화된 고품질 블로그 콘텐츠를 작성합니다.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: length === 'short' ? 1000 : length === 'medium' ? 2000 : 3000,
      temperature: 0.7,
    });

    return completion.choices[0]?.message?.content || '콘텐츠 생성에 실패했습니다.';
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error('블로그 콘텐츠 생성 중 오류가 발생했습니다. OpenAI API 키를 확인해주세요.');
  }
}

export async function generateSocialContent(params: SocialGenerationParams): Promise<string> {
  const { topic, mood, platform } = params;

  const prompt = `다음 요구사항에 맞춰서 소셜 미디어 캡션을 작성해주세요:

주제: ${topic}
분위기: ${mood}
플랫폼: ${platform}
스타일: ${PLATFORM_GUIDELINES[platform as keyof typeof PLATFORM_GUIDELINES]}

요구사항:
1. 매력적이고 참여를 유도하는 내용
2. 이모지 적절히 사용
3. 해시태그 포함
4. 한국어로 작성

소셜 미디어 캡션을 작성해주세요.`;

  try {
    const client = getOpenAIClient();
    const completion = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: '당신은 소셜 미디어 전문가입니다. 각 플랫폼에 맞는 매력적인 캡션을 작성합니다.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 500,
      temperature: 0.8,
    });

    return completion.choices[0]?.message?.content || '캡션 생성에 실패했습니다.';
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error('소셜 미디어 캡션 생성 중 오류가 발생했습니다. OpenAI API 키를 확인해주세요.');
  }
}

export async function generateEmailContent(params: EmailGenerationParams): Promise<string> {
  const { purpose, targetAudience, tone, callToAction } = params;

  const prompt = `다음 요구사항에 맞춰서 이메일 템플릿을 작성해주세요:

목적: ${purpose}
타겟 고객: ${targetAudience}
스타일: ${TONE_GUIDELINES[tone as keyof typeof TONE_GUIDELINES]}
${callToAction ? `콜투액션: ${callToAction}` : ''}

요구사항:
1. 이메일 제목 포함
2. 인사말로 시작
3. 본문 내용
4. ${callToAction ? `콜투액션 포함` : '적절한 마무리'}
5. 한국어로 작성

이메일 템플릿을 작성해주세요.`;

  try {
    const client = getOpenAIClient();
    const completion = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: '당신은 이메일 마케팅 전문가입니다. 효과적인 이메일 템플릿을 작성합니다.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 1500,
      temperature: 0.7,
    });

    return completion.choices[0]?.message?.content || '이메일 템플릿 생성에 실패했습니다.';
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error('이메일 템플릿 생성 중 오류가 발생했습니다. OpenAI API 키를 확인해주세요.');
  }
}

export async function generateProductContent(params: ProductGenerationParams): Promise<string> {
  const { productName, features, targetAudience, tone } = params;

  const prompt = `다음 요구사항에 맞춰서 상품 설명문을 작성해주세요:

상품명: ${productName}
주요 특징: ${features.join(', ')}
타겟 고객: ${targetAudience || '일반 소비자'}
스타일: ${TONE_GUIDELINES[tone as keyof typeof TONE_GUIDELINES]}

요구사항:
1. 상품명으로 시작
2. 특징을 매력적으로 설명
3. 타겟 고객의 니즈와 연결
4. 구매를 유도하는 마무리
5. 한국어로 작성

상품 설명문을 작성해주세요.`;

  try {
    const client = getOpenAIClient();
    const completion = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: '당신은 상품 설명 전문가입니다. 매력적이고 설득력 있는 상품 설명을 작성합니다.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 1000,
      temperature: 0.7,
    });

    return completion.choices[0]?.message?.content || '상품 설명 생성에 실패했습니다.';
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error('상품 설명 생성 중 오류가 발생했습니다. OpenAI API 키를 확인해주세요.');
  }
}

