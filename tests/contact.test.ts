import { expect, test } from 'vitest';
import { buildVcard, contactLink, publishProblems } from '../src/lib/contact';
import { sample } from './fixture';

const c = (o = {}) => ({ ...sample, ...o });

test('카카오톡을 이메일보다 먼저 쓴다', () => {
  expect(contactLink(c({ kakaoUrl: 'https://open.kakao.com/o/x', email: 'a@b.kr' }))).toBe('https://open.kakao.com/o/x');
  expect(contactLink(c({ email: 'a@b.kr' }))).toBe('mailto:a@b.kr');
  expect(contactLink(c())).toBeNull();
});

test('특수문자가 있어도 연락처가 깨지지 않는다', () => {
  const v = buildVcard(c({ name: '홍, 길;동', role: '제작\n운영' }), 'https://x.github.io/card/');
  expect(v).toContain('FN:홍\\, 길\\;동\r\n');
  expect(v).toContain('TITLE:제작\\n운영\r\n');
  expect(v).toContain('URL:https://x.github.io/card/\r\n');
  expect(v.startsWith('BEGIN:VCARD\r\nVERSION:3.0\r\n')).toBe(true);
  expect(v.endsWith('END:VCARD\r\n')).toBe(true);
});

test('전화와 이메일은 있을 때만 넣는다', () => {
  expect(buildVcard(c(), 'https://x.kr/')).not.toMatch(/TEL|EMAIL/);
  const v = buildVcard(c({ phone: '010-0000-0000', email: 'a@b.kr' }), 'https://x.kr/');
  expect(v).toContain('TEL;TYPE=CELL:010-0000-0000\r\n');
  expect(v).toContain('EMAIL:a@b.kr\r\n');
});

test('임시 내용이 남으면 공개할 수 없다', () => {
  expect(publishProblems(c())).toEqual(['draft', 'name', 'contact']);
  expect(publishProblems(c({ draft: false, name: '김가게', email: 'a@b.kr' }))).toEqual([]);
});

test('잘못 적은 주소와 이메일은 공개 전에 알려 준다', () => {
  const ready = { draft: false, name: '김가게' };
  expect(publishProblems(c({ ...ready, kakaoUrl: 'open.kakao.com/o/abc' }))).toEqual(['kakaoUrl']);
  expect(publishProblems(c({ ...ready, email: 'a@b.kr', portfolioUrl: 'my-site.kr' }))).toEqual(['portfolioUrl']);
  expect(publishProblems(c({ ...ready, email: 'a.b.kr' }))).toEqual(['email']);
  expect(publishProblems(c({ ...ready, kakaoUrl: 'https://open.kakao.com/o/abc', portfolioUrl: 'https://my-site.kr' }))).toEqual([]);
});

test('빈칸만 있는 연락처는 없는 것으로 본다', () => {
  expect(contactLink(c({ kakaoUrl: ' ', email: ' ' }))).toBeNull();
  expect(contactLink(c({ kakaoUrl: ' https://open.kakao.com/o/x ' }))).toBe('https://open.kakao.com/o/x');
});
