import { expect, test } from 'vitest';
import { samples } from '../src/config/samples';
import { dayLabel, hourLabel, isClosed, isTaken, lastDay, minutesLabel, seatsLeft, startHours, upcomingDays } from '../src/lib/schedule';

const scheduleOf = (id: string) => samples.find((s) => s.id === id)!.schedule!;
const salon = scheduleOf('salon');
const flower = scheduleOf('flower');
const studio = scheduleOf('studio');

test('내일부터 2주를 보여 주고 해가 바뀌어도 이어진다', () => {
  const days = upcomingDays(new Date(2026, 11, 30, 23, 50));
  expect(days).toHaveLength(14);
  expect(dayLabel(days[0])).toBe('12월 31일 (목)');
  expect(dayLabel(days[1])).toBe('1월 1일 (금)');
  expect(dayLabel(days[13])).toBe('1월 13일 (수)');
});

test('가게마다 쉬는 요일이 다르다', () => {
  const week = upcomingDays(new Date(2027, 0, 3), 7); // 월요일부터
  const closed = (s: typeof salon) => week.filter((d) => isClosed(s, d)).map((d) => '일월화수목금토'[d.getDay()]).join('');
  expect([salon, flower, studio].map(closed)).toEqual(['월', '', '월화']);
});

test('화면에 적힌 영업시간과 고를 수 있는 시간이 같다', () => {
  const two = (n: number) => String(n).padStart(2, '0');
  for (const s of samples.filter((x) => x.schedule)) {
    expect(s.info[0].text).toContain(`${two(s.schedule!.open)}:00~${two(s.schedule!.close)}:00`);
  }
});

test('시간을 오전과 오후로 적는다', () => {
  expect([10, 12, 13].map(hourLabel)).toEqual(['오전 10:00', '오후 12:00', '오후 1:00']);
});

test('걸리는 시간을 읽기 쉽게 적는다', () => {
  expect([40, 120, 150].map(minutesLabel)).toEqual(['약 40분', '약 2시간', '약 2시간 30분']);
});

test('영업시간 안에 끝나는 시간만 고를 수 있다', () => {
  expect(startHours(salon, 40)).toEqual([10, 11, 12, 13, 14, 15, 16, 17, 18, 19]);
  expect(startHours(salon, 180).at(-1)).toBe(17);
  expect(startHours(salon, 150).at(-1)).toBe(17);
  expect(startHours(flower)).toEqual([9, 10, 11, 12, 13, 14, 15, 16, 17, 18]);
});

test('공방은 정해진 수업 시간만 고를 수 있다', () => {
  expect(startHours(studio, 120)).toEqual([11, 14, 19]);
});

test('마감된 시간은 날마다 같고, 어느 날이든 가장 긴 시술을 예약할 자리가 남는다', () => {
  for (const day of upcomingDays(new Date(2027, 0, 20), 60)) {
    const taken = startHours(salon, 180).filter((h) => isTaken(day, h));
    expect(taken).toEqual(startHours(salon, 180).filter((h) => isTaken(new Date(day), h)));
    expect(taken.length).toBeGreaterThan(0);
    expect(taken.length).toBeLessThan(5);
  }
});

test('공방 수업은 날마다 들을 수 있는 시간이 남고, 한 반은 6명까지다', () => {
  for (const day of upcomingDays(new Date(2027, 0, 20), 60)) {
    const seats = startHours(studio, 120).map((h) => seatsLeft(day, h));
    expect(Math.max(...seats)).toBeGreaterThan(1);
    expect(Math.max(...seats)).toBeLessThanOrEqual(6);
    expect(Math.min(...seats)).toBeGreaterThanOrEqual(0);
  }
});

test('여러 주 수업의 마지막 날은 같은 요일이다', () => {
  expect(dayLabel(lastDay(new Date(2027, 0, 6), 4))).toBe('1월 27일 (수)');
  expect(dayLabel(lastDay(new Date(2027, 0, 30), 6))).toBe('3월 6일 (토)');
});
