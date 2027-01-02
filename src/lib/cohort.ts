// 여러 주 이어지는 수업의 기수와 접수 상태.
// 샘플이 오래되어 모두 마감된 것처럼 보이지 않도록 날짜를 방문한 날 기준으로 정한다.
import { addDays, hourLabel, weekday } from './schedule';
import { won } from './won';

export type CohortPlan = {
  /** 몇 기 */
  no: number;
  /** 수업 요일. 일요일이 0 */
  weekday: number;
  /** 시작 시 */
  hour: number;
  /** 접수 시작, 접수 마감. 오늘부터 며칠 뒤인지 적고 지난 날은 음수 */
  from: number;
  to: number;
  /** 이 날 이후 처음 오는 수업 요일에 개강한다 */
  start: number;
  /** 정원 */
  seats: number;
  /** 신청 인원 */
  taken: number;
  /** 대기 인원 */
  waiting?: number;
};

/** 접수 중, 마감 임박, 대기 접수, 접수 예정, 접수 마감 */
export type CohortState = 'open' | 'soon' | 'wait' | 'next' | 'end';

export type Cohort = {
  no: number;
  hour: number;
  from: Date;
  to: Date;
  start: Date;
  last: Date;
  seats: number;
  taken: number;
  waiting: number;
  daysLeft: number;
  state: CohortState;
};

export const statusLabel: Record<CohortState, string> = {
  open: '접수 중',
  soon: '마감 임박',
  wait: '대기 접수',
  next: '접수 예정',
  end: '접수 마감',
};

function stateOf({ from, to, seats, taken }: CohortPlan): CohortState {
  if (from > 0) return 'next';
  if (to < 0) return 'end';
  if (taken >= seats) return 'wait';
  return to <= 3 || seats - taken === 1 ? 'soon' : 'open';
}

export function cohorts(plans: CohortPlan[], weeks: number, today: Date): Cohort[] {
  return plans.map((plan) => {
    const earliest = addDays(today, plan.start);
    const start = addDays(earliest, (plan.weekday - earliest.getDay() + 7) % 7);
    return {
      no: plan.no,
      hour: plan.hour,
      from: addDays(today, plan.from),
      to: addDays(today, plan.to),
      start,
      last: addDays(start, (weeks - 1) * 7),
      seats: plan.seats,
      taken: plan.taken,
      waiting: plan.waiting ?? 0,
      daysLeft: plan.to,
      state: stateOf(plan),
    };
  });
}

export const canApply = ({ state }: Cohort) => state === 'open' || state === 'soon' || state === 'wait';

export const shortDay = (day: Date) => `${day.getMonth() + 1}월 ${day.getDate()}일`;
export const periodLabel = (from: Date, to: Date) => `${shortDay(from)} ~ ${shortDay(to)}`;
export const timeLabel = ({ start, hour }: Cohort) => `매주 ${weekday(start)}요일 ${hourLabel(hour)}`;
export const weekDates = ({ start }: Cohort, weeks: number) => Array.from({ length: weeks }, (_, i) => addDays(start, i * 7));

export function dueLabel(cohort: Cohort): string {
  if (!canApply(cohort)) return '';
  return cohort.daysLeft === 0 ? '오늘 접수 마감' : `접수 마감 ${cohort.daysLeft}일 전`;
}

/** 목록에서 상태 옆에 붙이는 짧은 설명 */
export function summary({ state, from, start, seats, taken }: Cohort): string {
  if (state === 'end') return '다음 기수 준비 중';
  if (state === 'next') return `${shortDay(from)}부터 접수`;
  return `${shortDay(start)} 개강, ${state === 'wait' ? '정원 마감' : `${seats - taken}자리 남음`}`;
}

/** 확인 화면에 보여 줄 줄. [이름, 내용] */
export function cohortReceipt(cohort: Cohort, price: number): [string, string][] {
  const wait = cohort.state === 'wait';
  return [
    ['신청자', '김샘플 (예시)'],
    ['수업 시간', timeLabel(cohort)],
    wait ? ['대기 순서', `${cohort.waiting + 1}번째`] : ['신청 현황', `${cohort.taken}명 / 정원 ${cohort.seats}명`],
    ['수강료', won(price) + (wait ? ' (자리가 나면)' : '')],
  ];
}
