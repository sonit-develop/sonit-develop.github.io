// 명함에 보이는 모든 내용은 이 파일에서 고칩니다.

export type Shop = {
  id: 'cafe' | 'salon' | 'flower' | 'studio';
  label: string;
  headline: string;
  button: string;
  tint: string;
};

export type Card = {
  draft: boolean;
  name: string;
  role: string;
  tagline: string;
  kakaoUrl: string;
  email: string;
  phone: string;
  saveContact: boolean;
  portfolioUrl: string;
  services: { title: string; text: string }[];
  shops: Shop[];
};

export const card: Card = {
  // true로 바꾸면 '임시 내용입니다' 표시가 붙고 공개가 멈춥니다.
  draft: false,

  name: '손토마',
  role: '홈페이지 제작자',
  tagline: '작은 가게와 개인을 위한 홈페이지 제작',

  // 비워 두면 나타나지 않습니다. 주소는 https:// 부터 모두 적습니다.
  // 문의하기 버튼은 카카오톡을 먼저 쓰고, 없으면 이메일로 연결합니다.
  kakaoUrl: '',
  email: 'sweark1@gmail.com',
  // 저장되는 연락처에만 들어갑니다. 누구나 볼 수 있으므로 공개할 번호만 넣습니다.
  phone: '',
  // true로 바꾸면 연락처 저장 버튼이 나타납니다.
  saveContact: false,
  portfolioUrl: '',

  services: [
    { title: '새 홈페이지 제작', text: '처음 만드는 가게와 개인 홈페이지' },
    { title: '기존 홈페이지 개편', text: '오래된 화면과 내용을 새로 정리' },
    { title: '휴대폰 화면 맞춤', text: '작은 화면에서도 읽고 누르기 쉽게' },
  ],

  // 가상의 가게로 만든 샘플입니다.
  shops: [
    { id: 'cafe', label: '카페', headline: '천천히,\n한 잔', button: '메뉴 보기', tint: '#d9e0d6' },
    { id: 'salon', label: '미용실', headline: '나다운\n머리', button: '예약하기', tint: '#dddee1' },
    { id: 'flower', label: '꽃집', headline: '오늘의\n꽃', button: '주문하기', tint: '#ead9da' },
    { id: 'studio', label: '공방', headline: '흙으로\n빚는 시간', button: '수업 신청', tint: '#cfd0d6' },
  ],
};
