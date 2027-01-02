// 샘플 가게의 예약, 주문, 수업 신청 화면에서 쓰는 문구와 계산
import { dayLabel, lastDay, minutesLabel, weekday } from './schedule';
import { won } from './won';

export type FlowKind = 'booking' | 'order' | 'class';

export const flows = {
  booking: {
    action: '예약하기',
    submit: '예약하기',
    pick: '어떤 시술을\n받으시겠어요?',
    when: '언제 오시겠어요?',
    check: '이대로 예약할까요?',
    notice: '체험용 샘플입니다. 실제로 예약되지 않으며, 고른 내용은 저장되지 않습니다.',
    done: '예약 화면을\n끝까지 체험하셨어요',
    doneText: '샘플이라 실제로 예약되지는 않았습니다',
    cta: '우리 가게에도 이런 예약 화면 만들기',
  },
  order: {
    action: '주문하기',
    submit: '주문하기',
    pick: '어떤 꽃을\n고르시겠어요?',
    when: '언제 찾으러\n오시겠어요?',
    check: '이대로 주문할까요?',
    notice: '체험용 샘플입니다. 실제로 주문되거나 결제되지 않으며, 고른 내용은 저장되지 않습니다.',
    done: '주문 화면을\n끝까지 체험하셨어요',
    doneText: '샘플이라 실제로 주문되지는 않았습니다',
    cta: '우리 가게에도 이런 주문 화면 만들기',
  },
  class: {
    action: '수업 신청',
    submit: '신청하기',
    pick: '어떤 수업을\n들으시겠어요?',
    when: '언제, 몇 분이\n오시겠어요?',
    check: '이대로 신청할까요?',
    notice: '체험용 샘플입니다. 실제로 신청되지 않으며, 고른 내용은 저장되지 않습니다.',
    done: '신청 화면을\n끝까지 체험하셨어요',
    doneText: '샘플이라 실제로 신청되지는 않았습니다',
    cta: '우리 가게에도 이런 신청 화면 만들기',
  },
} satisfies Record<FlowKind, Record<string, string>>;

/** 꽃마다 고르는 포장 */
export const wraps = [
  { name: '기본 포장', text: '깔끔한 종이로 감싸요', price: 0 },
  { name: '리본 포장', text: '색을 맞춘 리본을 더해요', price: 3000 },
  { name: '선물 상자', text: '상자에 담아 손편지 카드까지', price: 8000 },
];

export const MAX_ORDER = 10;

type Priced = { price: number; minutes?: number; weeks?: number };
type Choice = { count: number; wrap: number; day: Date };

export const unit = (kind: FlowKind) => (kind === 'class' ? '명' : '개');

export function lengthLabel({ minutes, weeks }: Pick<Priced, 'minutes' | 'weeks'>): string {
  if (weeks) return `매주 한 번, ${weeks}주`;
  return minutes ? minutesLabel(minutes) : '';
}

export const total = (kind: FlowKind, item: Priced, { count, wrap }: Pick<Choice, 'count' | 'wrap'>) =>
  (item.price + (kind === 'order' ? wraps[wrap].price : 0)) * count;

/** 확인 화면에 보여 줄 줄. [이름, 내용] */
export function receipt(kind: FlowKind, item: Priced, choice: Choice): [string, string][] {
  const person = '김샘플 (예시)';
  const times = (price: number) => `${won(price)} × ${choice.count}${unit(kind)}`;
  const sum = won(total(kind, item, choice));
  if (kind === 'booking') return [['예약자', person], ['걸리는 시간', lengthLabel(item)], ['금액', sum]];
  if (kind === 'order') {
    const wrap = wraps[choice.wrap];
    return [['주문자', person], ['꽃', times(item.price)], [wrap.name, wrap.price ? times(wrap.price) : '무료'], ['합계', sum]];
  }
  const period: [string, string] = item.weeks
    ? ['수업 기간', `매주 ${weekday(choice.day)}요일, ${dayLabel(lastDay(choice.day, item.weeks)).split(' (')[0]}까지`]
    : ['수업 시간', lengthLabel(item)];
  return [['신청자', person], period, ['수강료', times(item.price)], ['합계', sum]];
}
