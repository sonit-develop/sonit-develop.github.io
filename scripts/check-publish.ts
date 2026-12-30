// 임시 내용이나 잘못된 주소가 남아 있으면 공개를 멈춘다.
import { card } from '../src/config/card.ts';
import { publishProblems } from '../src/lib/contact.ts';

const messages: Record<string, string> = {
  draft: 'draft를 false로 바꿔 주세요.',
  name: '이름이나 활동명을 넣어 주세요.',
  contact: '카카오톡 주소나 이메일을 넣어 주세요.',
  kakaoUrl: '카카오톡 주소는 https:// 부터 적어 주세요.',
  email: '이메일 주소를 확인해 주세요.',
  portfolioUrl: '포트폴리오 주소는 https:// 부터 적어 주세요.',
};

const problems = publishProblems(card);
if (problems.length > 0) {
  console.error('아직 공개할 수 없습니다. src/config/card.ts를 확인해 주세요.');
  for (const p of problems) console.error(`- ${p}: ${messages[p]}`);
  process.exit(1);
}
console.log('공개할 수 있습니다.');
