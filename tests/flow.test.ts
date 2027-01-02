import { expect, test } from 'vitest';
import { samples } from '../src/config/samples';
import { lengthLabel, receipt, wraps } from '../src/lib/flow';

const day = new Date(2027, 0, 6);

test('예약은 걸리는 시간과 금액을 보여 준다', () => {
  expect(receipt('booking', { price: 35000, minutes: 40 }, { count: 1, wrap: 0, day })).toEqual([
    ['예약자', '김샘플 (예시)'],
    ['걸리는 시간', '약 40분'],
    ['금액', '35,000원'],
  ]);
});

test('주문은 꽃과 포장을 수량만큼 더한다', () => {
  const ribbon = wraps.findIndex((w) => w.name === '리본 포장');
  expect(receipt('order', { price: 45000 }, { count: 2, wrap: ribbon, day })).toEqual([
    ['주문자', '김샘플 (예시)'],
    ['꽃', '45,000원 × 2개'],
    ['리본 포장', '3,000원 × 2개'],
    ['합계', '96,000원'],
  ]);
});

test('기본 포장은 무료다', () => {
  const rows = receipt('order', { price: 7000 }, { count: 3, wrap: 0, day });
  expect(rows.slice(2)).toEqual([['기본 포장', '무료'], ['합계', '21,000원']]);
});

test('원데이 수업은 인원만큼 더한다', () => {
  expect(receipt('class', { price: 45000, minutes: 120 }, { count: 2, wrap: 0, day })).toEqual([
    ['신청자', '김샘플 (예시)'],
    ['수업 시간', '약 2시간'],
    ['수강료', '45,000원 × 2명'],
    ['합계', '90,000원'],
  ]);
});

test('여러 주 수업은 요일과 마지막 날을 알려 준다', () => {
  const rows = receipt('class', { price: 200000, minutes: 120, weeks: 4 }, { count: 1, wrap: 0, day });
  expect(rows[1]).toEqual(['수업 기간', '매주 수요일, 1월 27일까지']);
  expect(lengthLabel({ minutes: 120, weeks: 4 })).toBe('매주 한 번, 4주');
});

test('수업 설명에 적힌 기간과 실제 기간이 같다', () => {
  for (const item of samples.find((s) => s.id === 'studio')!.items) {
    expect(item.text.match(/(\d+)주/)?.[1], item.name).toBe(item.weeks?.toString());
  }
});
