import sharp from 'sharp';
import { expect, test } from 'vitest';
import { renderPreview } from '../src/lib/preview-image';

test('미리보기 이미지가 소개 문구를 따라 바뀐다', async () => {
  const [a, b] = await Promise.all([renderPreview('작은 가게와 개인을 위한 홈페이지 제작'), renderPreview('동네 가게 홈페이지를 만듭니다')]);
  const { width, height, format } = await sharp(a).metadata();
  expect([width, height, format]).toEqual([1200, 630, 'png']);
  expect(a.equals(b)).toBe(false);
});

test('긴 문구나 특수문자가 있어도 만들어진다', async () => {
  const long = '카페 & 미용실 <작은 가게>를 위한 홈페이지를 처음부터 끝까지 꼼꼼하게 만들어 드립니다. '.repeat(3);
  expect((await sharp(await renderPreview(long)).metadata()).width).toBe(1200);
});
