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
  imageFit?: 'cover' | 'contain'; // 기본 cover(꽉 채움). 'contain' 은 사진 전체를 보여 줍니다.
  links: { label: string | { ko: string; ja: string }; url: string }[]; // 예: [{ label: '스마트스토어', url: 'https://...' }]
  slug?: string; // 상세페이지 주소. detail 과 함께 넣으면 /products/<slug>/ 페이지가 생깁니다.
  detail?: { ko: ProductDetail; ja: ProductDetail };
};

export type ProductDetail = {
  eyebrow: string;
  title: string; // 줄바꿈은 \n
  lead: string;
  options: { name: string; note: string; from: string; to: string; at: number }[]; // at: 눈금 위치(0~100)
  pack: { title: string; before: string; after: string };
  specs: [string, string][];
  contact: { title: string; lead: string; rows: { label: string; text: string; url?: string }[] };
};

export const products: Product[] = [
  {
    slug: 'gochugaru-kimchi',
    name: { ko: '김치용 고추가루 (5kg×2봉)', ja: 'キムチ用唐辛子（5kg×2袋）' },
    desc: {
      ko: 'Asia市場 태양초 고추가루. 매운맛, 굵기, 수분을 귀사의 김치에 맞춰 공급하는 업무용 제품입니다.',
      ja: 'Asia市場 太陽草唐辛子。辛さ・粗さ・水分を貴社のキムチに合わせてお届けする業務用商品です。',
    },
    image: '/images/products/gochugaru-kimchi.jpg',
    imageFit: 'contain',
    links: [{ label: { ko: '大山 온라인숍', ja: '大山オンラインショップ' }, url: 'http://www.daesan.jp' }],
    detail: {
      ko: {
        eyebrow: '김치공장·업무용 고객님께',
        title: '매운맛도, 굵기도, 수분도.\n귀사의 김치에 맞춥니다.',
        lead: '수입한 원료를 이바라키 공장에서 가공합니다. 원하시는 조건을 듣고 가장 알맞은 고추가루로 조정해 공급합니다.',
        options: [
          { name: '매운맛', note: '원하는 맛 그대로', from: '약하게', to: '강하게', at: 62 },
          { name: '굵기', note: '색감과 모양에 맞춰', from: '곱게', to: '굵게', at: 45 },
          { name: '수분', note: '제조 공정에 맞춰', from: '적게', to: '많게', at: 35 },
        ],
        pack: { title: '10kg을 쓸 때, 개봉은 단 2번.', before: '일반 1kg 포장: 10번', after: '5kg 포장: 2번' },
        specs: [
          ['상품명', 'Asia市場 태양초 고추가루 (김치용)'],
          ['내용량', '5kg×2봉 (1상자)'],
          ['원재료명', '고추(중국)'],
          ['가공', '이바라키 공장'],
          ['보관방법', '15℃ 이하, 직사광선 피함'],
        ],
        contact: {
          title: '구입·상담 안내',
          lead: '가격·사양·수량은 편하게 문의해 주십시오.',
          rows: [
            { label: '전화', text: '048-999-4545', url: 'tel:+81489994545' },
            { label: '휴대전화', text: '090-5155-8281', url: 'tel:+819051558281' },
            { label: 'LINE', text: '@bgc0413k' },
            { label: '카카오톡', text: 'asia시장' },
          ],
        },
      },
      ja: {
        eyebrow: 'キムチ工場・業務用のお客様へ',
        title: '辛さも、粗さも、水分も。\n貴社のキムチに合わせます。',
        lead: '輸入した原料を茨城の工場で加工。ご希望をうかがい、最適な唐辛子に調整してお届けします。',
        options: [
          { name: '辛さ', note: '味の決め手を、狙いどおりに', from: '控えめ', to: '強め', at: 62 },
          { name: '粗さ', note: '色のりと見た目に合わせて', from: '細かく', to: '粗く', at: 45 },
          { name: '水分', note: '製造工程に合わせて', from: '少なめ', to: '多め', at: 35 },
        ],
        pack: { title: '10kg使うなら、開封は2回だけ。', before: '一般的な1kg包装：10回', after: '5kg包装：2回' },
        specs: [
          ['商品名', 'Asia市場 太陽草唐辛子（キムチ用）'],
          ['内容量', '5kg×2袋（1箱）'],
          ['原材料名', '唐辛子（中国）'],
          ['加工', '茨城工場'],
          ['保存方法', '15℃以下・直射日光を避ける'],
        ],
        contact: {
          title: 'ご購入・ご相談はこちら',
          lead: '価格・仕様・数量は、お気軽にお問い合わせください。',
          rows: [
            { label: '電話', text: '048-999-4545', url: 'tel:+81489994545' },
            { label: '携帯電話', text: '090-5155-8281', url: 'tel:+819051558281' },
            { label: 'LINE', text: '@bgc0413k' },
            { label: 'カカオトーク', text: 'asia시장' },
          ],
        },
      },
    },
  },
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
