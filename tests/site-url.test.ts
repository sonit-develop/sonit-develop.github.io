import { expect, test } from 'vitest';
import { siteUrl } from '../src/lib/site-url';

test('저장소 이름이 붙은 주소와 최상위 주소를 만든다', () => {
  expect(siteUrl('https://x.github.io', '/card')).toBe('https://x.github.io/card/');
  expect(siteUrl('https://x.github.io/', '/card/')).toBe('https://x.github.io/card/');
  expect(siteUrl('https://x.github.io/', '/')).toBe('https://x.github.io/');
});
