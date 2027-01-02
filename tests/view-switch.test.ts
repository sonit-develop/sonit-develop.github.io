import { expect, test } from 'vitest';
import { firstVisit, nextView, switchLabel, viewFromHash } from '../src/lib/view-switch';

test('누를 때마다 리스트, 타일, 풀스크린 순서로 돌아온다', () => {
  expect(nextView('list')).toBe('tile');
  expect(nextView('tile')).toBe('full');
  expect(nextView('full')).toBe('list');
});

test('주소에 적힌 보기로 열고, 모르는 값이면 리스트로 연다', () => {
  expect(viewFromHash('#full')).toBe('full');
  expect(viewFromHash('')).toBe('list');
  expect(viewFromHash('#없는보기')).toBe('list');
});

test('버튼 이름이 지금 보기와 다음 보기를 알려 준다', () => {
  expect(switchLabel('full')).toBe('지금 풀스크린 보기, 누르면 리스트 보기');
});

test('안내는 처음 한 번만 보인다', () => {
  const saved = new Map<string, string>();
  const storage = { getItem: (k: string) => saved.get(k) ?? null, setItem: (k: string, v: string) => void saved.set(k, v) };
  expect(firstVisit(() => storage)).toBe(true);
  expect(firstVisit(() => storage)).toBe(false);
});

test('저장이 막힌 브라우저에서도 멈추지 않고 안내를 보여 준다', () => {
  expect(firstVisit(() => { throw new Error('막힘'); })).toBe(true);
});
