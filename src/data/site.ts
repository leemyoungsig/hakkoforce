// ─────────────────────────────────────────────
// 사이트 기본 정보. 링크가 생기면 여기만 고치면 됩니다.
// 빈 문자열('')이면 화면에 "준비 중"으로 표시됩니다.
// ─────────────────────────────────────────────

export const site = {
  handle: '@hakkoforce',
  contactEmail: 'jeonju2009@gmail.com',
  contactPhone: '+81-90-5155-8281', // 일본 휴대전화. 비우면('') 화면에서 숨겨집니다.
  sns: {
    youtube: 'https://www.youtube.com/channel/UCS733nS6viNNiPpGVeeZbaQ',
    tiktok: '',    // 예: 'https://www.tiktok.com/@hakkoforce'
    instagram: '', // 예: 'https://www.instagram.com/hakkoforce'
  },
};

// 영상모음: 최신 영상을 위에 추가하세요.
// platform: 'youtube' | 'tiktok' | 'instagram'
// youtubeId 를 넣으면 사이트 안에서 바로 재생됩니다.
export type Video = {
  platform: 'youtube' | 'tiktok' | 'instagram';
  title: { ko: string; ja: string };
  url?: string;
  youtubeId?: string;
};

export const videos: Video[] = [
  // { platform: 'youtube', youtubeId: 'xxxxxxxxxxx', title: { ko: '츠키지 시장 산책', ja: '築地市場さんぽ' } },
];

// 제품: 사이트에서 결제하지 않고 기존 판매처로 연결합니다.
export type Product = {
  name: { ko: string; ja: string };
  desc: { ko: string; ja: string };
  image?: string; // public/images/ 아래 경로. 예: '/images/products/kimchi.jpg'
  links: { label: string; url: string }[]; // 예: [{ label: '스마트스토어', url: 'https://...' }]
};

export const products: Product[] = [
  {
    name: { ko: '수제 김치', ja: '手作りキムチ' },
    desc: {
      ko: '식품을 공부한 사람이 직접 담그는 김치. 판매처 링크는 곧 연결됩니다.',
      ja: '食品を学んだ作り手が自ら漬けるキムチ。販売先リンクは近日公開します。',
    },
    links: [],
  },
  {
    name: { ko: '발효 식품 셀렉션', ja: '発酵食品セレクション' },
    desc: {
      ko: '동경 Tokyo와 한국의 시장에서 찾은 발효 식품을 소개할 예정입니다.',
      ja: '東京と韓国の市場で見つけた発酵食品をご紹介する予定です。',
    },
    links: [],
  },
];
