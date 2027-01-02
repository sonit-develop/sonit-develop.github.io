import { existsSync } from 'node:fs';
import { expect, test } from 'vitest';
import { card } from '../src/config/card';
import { samples } from '../src/config/samples';

test('샘플마다 명함의 업종, 메뉴 종류, 사진이 맞게 연결된다', () => {
  expect(samples.length).toBeGreaterThan(0);
  for (const s of samples) {
    expect(card.shops.map((shop) => shop.id)).toContain(s.id);
    for (const group of s.groups) expect(s.items.some((item) => item.group === group)).toBe(true);
    for (const item of s.items) {
      expect(s.groups).toContain(item.group);
      expect(existsSync(`src/assets/samples/${s.id}/${item.photo}.jpg`), item.photo).toBe(true);
    }
  }
});

test('명함의 모든 업종에 샘플 페이지가 있다', () => {
  expect(samples.map((s) => s.id).sort()).toEqual(card.shops.map((shop) => shop.id).sort());
});
