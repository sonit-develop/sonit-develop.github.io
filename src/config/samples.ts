// 샘플 가게 페이지의 내용. 모두 가상의 가게입니다.
import type { FlowKind } from '../lib/flow';
import type { CohortPlan } from '../lib/cohort';
import type { Schedule } from '../lib/schedule';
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
  /** 사진이 잘릴 때 남길 가로 위치. 왼쪽 끝이 0%, 비우면 가운데 */
  focus?: `${number}%`;
  /** 걸리는 시간(분). 예약과 수업 신청 화면이 있는 가게는 모두 적는다 */
  minutes?: number;
  /** 여러 주 이어지는 수업의 기간 */
  weeks?: number;
  /** 여러 주 수업의 기수. 먼저 보여 줄 기수부터 적는다 */
  cohorts?: CohortPlan[];
};

export type Sample = {
  id: Shop['id'];
  /** 풀스크린 보기 아래 가격표의 제목 */
  listTitle: string;
  /** 리스트 보기에서 종류 아래에 붙이는 안내 */
  groupNotes?: Record<string, string>;
  /** 예약(booking), 주문(order), 수업 신청(class) 체험 화면을 붙인다. schedule도 함께 적는다 */
  flow?: FlowKind;
  schedule?: Schedule;
  groups: string[];
  items: SampleItem[];
  info: { title: string; text: string }[];
};

export const samples: Sample[] = [
  {
    id: 'cafe',
    listTitle: '전체 메뉴',
    groups: ['커피', '음료', '디저트'],
    items: [
      { group: '커피', name: '카페라떼', text: '고소한 원두와 부드러운 우유', price: 5000, photo: 'latte', wide: true },
      { group: '커피', name: '브루잉 커피', text: '주문 후 한 잔씩 천천히 내려요', price: 5500, photo: 'brewed' },
      { group: '커피', name: '콜드브루', text: '밤새 우려 깔끔하고 진한 맛', price: 5500, photo: 'coldbrew', focus: '30%' },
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
  {
    id: 'salon',
    listTitle: '전체 시술',
    flow: 'booking',
    schedule: { open: 10, close: 20, closed: [1] },
    groups: ['커트', '펌·염색', '케어'],
    items: [
      { group: '커트', name: '단발 커트', text: '얼굴선에 맞춰 가볍게 다듬어요', price: 35000, photo: 'bob', minutes: 40, wide: true, focus: '62%' },
      { group: '커트', name: '남성 커트', text: '손질하기 쉬운 깔끔한 옆선', price: 28000, photo: 'mens-cut', minutes: 30, focus: '35%' },
      { group: '펌·염색', name: '굵은 웨이브 펌', text: '긴 머리에 자연스럽게 흐르는 웨이브', price: 150000, photo: 'wave', minutes: 180 },
      { group: '펌·염색', name: '볼륨 펌', text: '뿌리부터 살아나는 풍성한 볼륨', price: 130000, photo: 'volume-perm', minutes: 150 },
      { group: '펌·염색', name: '내추럴 컬', text: '타고난 곱슬을 살린 또렷한 컬', price: 140000, photo: 'natural-curl', minutes: 120, wide: true },
      { group: '펌·염색', name: '컬러 염색', text: '나만의 색을 상담으로 찾아요', price: 120000, photo: 'color', minutes: 120, wide: true },
      { group: '케어', name: '두피 케어', text: '시원하게 씻어 내는 두피 관리', price: 50000, photo: 'scalp-care', minutes: 50, wide: true },
      { group: '케어', name: '드라이 스타일링', text: '중요한 날을 위한 손질', price: 30000, photo: 'blow-dry', minutes: 30 },
    ],
    info: [
      { title: '영업시간', text: '화~일 10:00~20:00' },
      { title: '오시는 길', text: '샘플동 2층, 버스정류장 앞' },
    ],
  },
  {
    id: 'flower',
    listTitle: '전체 꽃',
    flow: 'order',
    schedule: { open: 9, close: 19, closed: [] },
    groups: ['꽃다발', '한 송이', '화분'],
    items: [
      { group: '꽃다발', name: '피치 꽃다발', text: '복숭앗빛 꽃과 초록 잎을 풍성하게', price: 65000, photo: 'peach-bouquet', wide: true },
      { group: '꽃다발', name: '튤립 꽃다발', text: '봄을 그대로 묶은 분홍 튤립', price: 45000, photo: 'tulip-bouquet' },
      { group: '꽃다발', name: '오렌지 꽃다발', text: '눈에 띄는 선명한 색', price: 55000, photo: 'orange-bouquet' },
      { group: '꽃다발', name: '크라프트 꽃다발', text: '해바라기와 들꽃을 종이로 감싸요', price: 39000, photo: 'kraft-bouquet' },
      { group: '한 송이', name: '장미 한 송이', text: '가볍게 마음을 전할 때', price: 7000, photo: 'one-rose' },
      { group: '한 송이', name: '튤립 한 송이', text: '책상 위에 두는 작은 봄', price: 6000, photo: 'one-tulip', wide: true },
      { group: '화분', name: '다육 화분', text: '물을 자주 주지 않아도 잘 자라요', price: 18000, photo: 'succulent' },
      { group: '화분', name: '산세베리아', text: '어디에 두어도 어울리는 초록', price: 35000, photo: 'snake-plant', wide: true },
      { group: '화분', name: '미니 선인장', text: '손바닥만 한 작은 화분', price: 12000, photo: 'cactus' },
    ],
    info: [
      { title: '영업시간', text: '매일 09:00~19:00' },
      { title: '오시는 길', text: '샘플동 1층, 시장 입구 옆' },
    ],
  },
  {
    id: 'studio',
    listTitle: '전체 수업',
    flow: 'class',
    schedule: { open: 11, close: 21, closed: [1, 2], starts: [11, 14, 19] },
    groups: ['정규반', '심화반', '원데이'],
    groupNotes: {
      정규반: '기수마다 접수기간에 신청해요',
      심화반: '기수마다 접수기간에 신청해요',
      원데이: '원하는 날짜를 골라 신청해요',
    },
    items: [
      {
        group: '정규반', name: '물레 기초반', text: '중심 잡기부터 차근차근', price: 200000, photo: 'wheel-basic', minutes: 120, weeks: 4,
        cohorts: [
          { no: 7, weekday: 3, hour: 19, from: -9, to: 8, start: 11, seats: 8, taken: 5 },
          { no: 8, weekday: 6, hour: 14, from: -9, to: 8, start: 11, seats: 8, taken: 8, waiting: 2 },
          { no: 9, weekday: 3, hour: 19, from: 22, to: 36, start: 40, seats: 8, taken: 0 },
        ],
      },
      {
        group: '정규반', name: '달항아리반', text: '천천히 쌓아 올리는 큰 항아리', price: 320000, photo: 'moon-jar', minutes: 120, weeks: 6, wide: true,
        cohorts: [
          { no: 4, weekday: 4, hour: 14, from: -6, to: 2, start: 5, seats: 6, taken: 5 },
          { no: 5, weekday: 0, hour: 11, from: 34, to: 48, start: 52, seats: 6, taken: 0 },
        ],
      },
      {
        group: '심화반', name: '화병반', text: '여러 모양의 병 빚기', price: 240000, photo: 'vases', minutes: 120, weeks: 4,
        cohorts: [
          { no: 4, weekday: 5, hour: 19, from: 12, to: 26, start: 30, seats: 6, taken: 0 },
          { no: 3, weekday: 5, hour: 19, from: -30, to: -12, start: -9, seats: 6, taken: 6 },
        ],
      },
      {
        group: '심화반', name: '유약반', text: '색과 질감을 실험해요', price: 260000, photo: 'glaze', minutes: 120, weeks: 4, wide: true,
        cohorts: [
          { no: 2, weekday: 0, hour: 14, from: -4, to: 10, start: 13, seats: 6, taken: 2 },
        ],
      },
      {
        group: '심화반', name: '술병과 잔 세트', text: '한 벌을 차근히 완성해요', price: 280000, photo: 'bottle-set', minutes: 120, weeks: 5,
        cohorts: [
          { no: 2, weekday: 4, hour: 19, from: -10, to: 5, start: 8, seats: 6, taken: 6, waiting: 1 },
        ],
      },
      { group: '원데이', name: '물레 체험', text: '흙을 처음 만져도 괜찮아요', price: 60000, photo: 'wheel', minutes: 120, wide: true },
      { group: '원데이', name: '컵 만들기', text: '매일 쓰는 나만의 컵', price: 45000, photo: 'cups', minutes: 120 },
      { group: '원데이', name: '접시 만들기', text: '넓게 펴서 만드는 첫 그릇', price: 45000, photo: 'plates', minutes: 120 },
      { group: '원데이', name: '머그 만들기', text: '손잡이까지 직접 붙여요', price: 50000, photo: 'mug', minutes: 120, focus: '20%' },
    ],
    info: [
      { title: '운영시간', text: '수~일 11:00~21:00' },
      { title: '오시는 길', text: '샘플동 지하 1층, 공원 맞은편' },
    ],
  },
];
