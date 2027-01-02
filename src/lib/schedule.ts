// 샘플 예약 화면의 날짜와 시간. 서버 없이 화면만 보여 주므로 마감된 시간도 정해진 계산으로 만든다.
const WEEKDAYS = '일월화수목금토';
const CLASS_SIZE = 6;

export type Schedule = {
  open: number;
  close: number;
  /** 쉬는 요일. 일요일이 0 */
  closed: number[];
  /** 시작 시간이 정해져 있으면 적는다. 비우면 한 시간마다 */
  starts?: number[];
};

export const weekday = (day: Date) => WEEKDAYS[day.getDay()];
export const dayLabel = (day: Date) => `${day.getMonth() + 1}월 ${day.getDate()}일 (${weekday(day)})`;
export const clock = (hour: number) => `${((hour + 11) % 12) + 1}:00`;
export const hourLabel = (hour: number) => `${hour < 12 ? '오전' : '오후'} ${clock(hour)}`;

export function minutesLabel(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return ['약', hours && `${hours}시간`, rest && `${rest}분`].filter(Boolean).join(' ');
}

/** 내일부터 이어지는 날짜 */
export function upcomingDays(today: Date, count = 14): Date[] {
  return Array.from({ length: count }, (_, i) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + i + 1));
}

export const isClosed = (schedule: Schedule, day: Date) => schedule.closed.includes(day.getDay());

/** 영업시간 안에 끝낼 수 있는 시작 시간 */
export function startHours({ open, close, starts }: Schedule, minutes = 0): number[] {
  const hours = starts ?? Array.from({ length: close - open }, (_, i) => open + i);
  return hours.filter((hour) => hour * 60 + minutes <= close * 60);
}

/** 이미 예약이 찬 것처럼 보여 줄 시간 */
export const isTaken = (day: Date, hour: number) => (day.getDate() * 3 + hour * 5) % 7 < 2;

/** 수업에 남은 자리. 0이면 마감 */
export const seatsLeft = (day: Date, hour: number) => (day.getDate() * 5 + hour * 3) % (CLASS_SIZE + 1);

/** 매주 이어지는 수업의 마지막 날 */
export const lastDay = (first: Date, weeks: number) =>
  new Date(first.getFullYear(), first.getMonth(), first.getDate() + (weeks - 1) * 7);
