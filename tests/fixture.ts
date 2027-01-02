import type { Card } from '../src/config/card';

// 실제 설정이 바뀌어도 테스트가 유지되도록 따로 둔 임시 내용
export const sample: Card = {
  draft: true,
  name: '홍길동',
  role: '홈페이지 제작자',
  tagline: '작은 가게와 개인을 위한 홈페이지 제작',
  kakaoUrl: '',
  email: '',
  phone: '',
  saveContact: false,
  portfolioUrl: '',
  services: [{ title: '새 홈페이지 제작', text: '처음 만드는 가게와 개인 홈페이지' }],
  shops: [{ id: 'cafe', label: '카페', headline: '천천히,\n한 잔', button: '메뉴 보기', tint: '#d9e0d6' }],
};
