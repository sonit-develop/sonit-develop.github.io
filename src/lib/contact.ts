import type { Card } from '../config/card';

export function contactLink(c: Card): string | null {
  const kakao = c.kakaoUrl.trim();
  const email = c.email.trim();
  if (kakao) return kakao;
  if (email) return `mailto:${email}`;
  return null;
}

const isWebUrl = (value: string) => value.startsWith('https://') && URL.canParse(value);
const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const escapeText = (s: string) =>
  s.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1');

export function buildVcard(c: Card, siteUrl: string): string {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:;${escapeText(c.name)};;;`,
    `FN:${escapeText(c.name)}`,
    `TITLE:${escapeText(c.role)}`,
    c.phone.trim() && `TEL;TYPE=CELL:${c.phone.trim()}`,
    c.email.trim() && `EMAIL:${c.email.trim()}`,
    `URL:${siteUrl}`,
    'END:VCARD',
  ];
  return lines.filter(Boolean).join('\r\n') + '\r\n';
}

/** 공개하기 전에 채우거나 고쳐야 하는 항목. 비어 있으면 공개할 수 있다. */
export function publishProblems(c: Card): string[] {
  const problems: string[] = [];
  if (c.draft) problems.push('draft');
  if (!c.name.trim() || c.name === '홍길동') problems.push('name');
  if (!contactLink(c)) problems.push('contact');
  if (c.kakaoUrl.trim() && !isWebUrl(c.kakaoUrl.trim())) problems.push('kakaoUrl');
  if (c.email.trim() && !isEmail(c.email.trim())) problems.push('email');
  if (c.portfolioUrl.trim() && !isWebUrl(c.portfolioUrl.trim())) problems.push('portfolioUrl');
  return problems;
}
