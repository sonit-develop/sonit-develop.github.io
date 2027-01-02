// 샘플 가게 페이지의 내용. 모두 가상의 가게입니다.
import type { Shop } from './card';

export type SampleItem = {
  group: string;
  name: string;
  text: string;
  /** 원 단위 */
  price: number;
  /** src/assets/samples/업종/ 아래 사진 이름 */
  photo: string;
  /** 타일 보기에서 두 칸을 차지한다 */
  wide?: boolean;
};

export type Sample = {
  id: Shop['id'];
  groups: string[];
  items: SampleItem[];
  info: { title: string; text: string }[];
};

export const samples: Sample[] = [
  {
    id: 'cafe',
    groups: ['커피', '음료', '디저트'],
    items: [
      { group: '커피', name: '카페라떼', text: '고소한 원두와 부드러운 우유', price: 5000, photo: 'latte', wide: true },
      { group: '커피', name: '브루잉 커피', text: '주문 후 한 잔씩 천천히 내려요', price: 5500, photo: 'brewed' },
      { group: '커피', name: '콜드브루', text: '밤새 우려 깔끔하고 진한 맛', price: 5500, photo: 'coldbrew' },
      { group: '커피', name: '아이스 라떼', text: '얼음 위에 진하게 내린 에스프레소', price: 5500, photo: 'iced-latte' },
      { group: '음료', name: '라임 아이스티', text: '상큼한 라임을 더한 홍차', price: 6000, photo: 'lime-tea' },
      { group: '음료', name: '밀크티', text: '쿠키와 잘 어울리는 따뜻한 홍차', price: 6000, photo: 'milk-tea', wide: true },
      { group: '디저트', name: '크루아상', text: '겹겹이 바삭한 버터 크루아상', price: 4500, photo: 'croissant' },
      { group: '디저트', name: '블루베리 치즈케이크', text: '새콤한 블루베리를 듬뿍 올렸어요', price: 7000, photo: 'cheesecake', wide: true },
      { group: '디저트', name: '초코칩 쿠키', text: '큼직한 초콜릿이 씹히는 쿠키', price: 3500, photo: 'cookie' },
    ],
    info: [
      { title: '영업시간', text: '매일 10:00~20:00' },
      { title: '오시는 길', text: '샘플동 1층, 지하철역 3분' },
    ],
  },
];
