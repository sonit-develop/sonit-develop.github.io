import { expect, test } from 'vitest';
import { samples } from '../src/config/samples';
import { cohortReceipt, cohorts, dueLabel, periodLabel, statusLabel, summary, weekDates, type CohortPlan } from '../src/lib/cohort';

const today = new Date(2027, 0, 2, 15, 30); // 토요일
const plan: CohortPlan = { no: 7, weekday: 3, hour: 19, from: -9, to: 8, start: 11, seats: 8, taken: 5 };
const one = (change: Partial<CohortPlan> = {}, weeks = 4) => cohorts([{ ...plan, ...change }], weeks, today)[0];

const studio = samples.find((s) => s.id === 'studio')!;
const courses = studio.items.filter((item) => item.cohorts);

test('접수기간과 수업기간을 오늘 기준으로 정한다', () => {
  const c = one();
  expect(periodLabel(c.from, c.to)).toBe('12월 24일 ~ 1월 10일');
  expect(periodLabel(c.start, c.last)).toBe('1월 13일 ~ 2월 3일');
});

test('접수기간과 남은 자리에 따라 상태가 나뉜다', () => {
  expect(one().state).toBe('open');
  expect(one({ to: 3 }).state).toBe('soon');
  expect(one({ taken: 7 }).state).toBe('soon');
  expect(one({ taken: 8 }).state).toBe('wait');
  expect(one({ from: 1, to: 9, taken: 0 }).state).toBe('next');
  expect(one({ from: -30, to: -1 }).state).toBe('end');
});

test('접수 첫날과 마지막 날에도 신청할 수 있다', () => {
  expect(one({ from: 0 }).state).toBe('open');
  expect(one({ to: 0 }).state).toBe('soon');
  expect(dueLabel(one({ to: 0 }))).toBe('오늘 접수 마감');
  expect(dueLabel(one())).toBe('접수 마감 8일 전');
  expect(dueLabel(one({ from: 2 }))).toBe('');
});

test('목록에는 개강일과 남은 자리를 짧게 적는다', () => {
  expect([one(), one({ taken: 8 }), one({ from: 12, to: 26, taken: 0 }), one({ from: -30, to: -1 })].map(summary)).toEqual([
    '1월 13일 개강, 3자리 남음',
    '1월 13일 개강, 정원 마감',
    '1월 14일부터 접수',
    '다음 기수 준비 중',
  ]);
  expect(statusLabel.wait).toBe('대기 접수');
});

test('매주 수업하는 날짜를 모두 알려 준다', () => {
  expect(weekDates(one(), 4).map((d) => `${d.getMonth() + 1}/${d.getDate()}`)).toEqual(['1/13', '1/20', '1/27', '2/3']);
});

test('신청과 대기 신청의 확인 내용이 다르다', () => {
  expect(cohortReceipt(one(), 200000)).toEqual([
    ['신청자', '김샘플 (예시)'],
    ['수업 시간', '매주 수요일 오후 7:00'],
    ['신청 현황', '5명 / 정원 8명'],
    ['수강료', '200,000원'],
  ]);
  const rows = cohortReceipt(one({ taken: 8, waiting: 2 }), 200000);
  expect(rows[2]).toEqual(['대기 순서', '3번째']);
  expect(rows[3]).toEqual(['수강료', '200,000원 (자리가 나면)']);
});

test('정규반과 심화반은 기수로, 원데이는 날짜로 신청한다', () => {
  expect(courses.map((item) => item.group)).toEqual(['정규반', '정규반', '심화반', '심화반', '심화반']);
  for (const item of studio.items) expect(Boolean(item.cohorts), item.name).toBe(Boolean(item.weeks));
});

test('어느 날 방문해도 공방 기수가 운영 시간과 맞고 접수가 끝난 뒤 개강한다', () => {
  const { closed, starts } = studio.schedule!;
  for (let i = 0; i < 40; i++) {
    const day = new Date(2027, 1, 20 + i);
    const states = new Set<string>();
    for (const item of courses) {
      for (const c of cohorts(item.cohorts!, item.weeks!, day)) {
        states.add(c.state);
        expect(closed).not.toContain(c.start.getDay());
        expect(starts).toContain(c.hour);
        expect(c.start.getTime(), `${item.name} ${c.no}기`).toBeGreaterThan(c.to.getTime());
        expect(c.taken).toBeLessThanOrEqual(c.seats);
      }
    }
    expect([...states].sort()).toEqual(['end', 'next', 'open', 'soon', 'wait']);
  }
});
