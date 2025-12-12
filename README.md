# AutoContent - AI 콘텐츠 생성 플랫폼

AI를 활용한 자동 콘텐츠 생성 웹 애플리케이션입니다.
블로그 포스트, 소셜 미디어 캡션, 이메일 템플릿, 상품 설명을 자동으로 생성합니다.

## 🚀 주요 기능

- **AI 기반 콘텐츠 생성**: OpenAI GPT-4o-mini를 활용한 고품질 콘텐츠 생성
- **다양한 콘텐츠 타입**: 블로그, 소셜 미디어, 이메일, 상품 설명
- **사용자 관리**: Supabase 기반 인증 및 프로필 관리
- **사용량 추적**: 프리미엄/무료 플랜에 따른 생성 제한
- **콘텐츠 히스토리**: 생성된 콘텐츠 저장 및 관리

## 🛠️ 설치 및 설정

### 1. 환경변수 설정

`.env.local` 파일을 생성하고 다음 변수를 설정하세요:

```bash
# Supabase 설정 (이미 설정됨)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# OpenAI API 키 (필수)
OPENAI_API_KEY=your_openai_api_key
```

### 2. OpenAI API 키 얻기

1. [OpenAI Platform](https://platform.openai.com/)에 접속
2. 계정 생성 및 로그인
3. API Keys 메뉴에서 새 키 생성
4. 생성된 키를 `.env.local` 파일의 `OPENAI_API_KEY`에 입력

### 3. 패키지 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

서버가 `http://localhost:3000`에서 실행됩니다.

## 📋 사용 방법

### 회원가입/로그인
1. 메인 페이지에서 로그인 버튼 클릭
2. 이메일/비밀번호로 회원가입 또는 로그인
3. Google 계정으로도 로그인 가능

### 콘텐츠 생성
1. 대시보드에서 원하는 콘텐츠 타입 선택
2. 폼에 필요한 정보 입력 (제목, 키워드, 스타일 등)
3. "생성하기" 버튼 클릭
4. AI가 콘텐츠를 생성하여 결과 페이지로 이동

### 사용량 관리
- 무료 플랜: 월 10회 생성 제한
- 프리미엄 플랜: 무제한 생성 + 고급 기능

## 🏗️ 프로젝트 구조

```
src/
├── components/          # 재사용 가능한 컴포넌트
│   ├── ContentForm/     # 콘텐츠 생성 폼들
│   └── ...
├── hooks/               # 커스텀 훅
├── lib/                 # 유틸리티 및 API 클라이언트
├── pages/               # Next.js 페이지들
├── layouts/             # 레이아웃 컴포넌트
└── types/               # TypeScript 타입 정의
```

## 🔧 기술 스택

- **Frontend**: Next.js 14, React 18, TypeScript
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **AI**: OpenAI GPT-4o-mini
- **Styling**: CSS-in-JS (인라인 스타일)

## 📝 API 엔드포인트

### 콘텐츠 생성
- `POST /api/generate/blog` - 블로그 포스트 생성
- `POST /api/generate/social` - 소셜 미디어 캡션 생성
- `POST /api/generate/email` - 이메일 템플릿 생성
- `POST /api/generate/product` - 상품 설명 생성

## 🤝 기여하기

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스를 따릅니다.
