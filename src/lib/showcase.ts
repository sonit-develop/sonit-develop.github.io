export type Slot = -1 | 0 | 1 | 2;

/** 가운데 0, 왼쪽 -1, 오른쪽 1, 뒤에 숨은 자리 2 */
export function slot(index: number, active: number, count: number): Slot {
  const ahead = (index - active + count) % count;
  if (ahead === 0) return 0;
  if (ahead === count - 1) return -1;
  return ahead === 1 ? 1 : 2;
}

/** 누른 자리가 가운데 화면의 왼쪽 -1, 안쪽 0, 오른쪽 1 */
export function sideOf(x: number, { middle, width }: { middle: number; width: number }): -1 | 0 | 1 {
  if (Math.abs(x - middle) <= width / 2) return 0;
  return x < middle ? -1 : 1;
}

interface Options {
  count: number;
  reduced: boolean;
  show: (index: number) => void;
}

/** 업종을 차례로 보여 준다. 직접 고르면 자동 넘김을 멈춘다. */
export function startShowcase({ count, reduced, show }: Options) {
  let active = 0;
  let stopped = reduced;
  let timer: ReturnType<typeof setInterval> | undefined;

  const pause = () => clearInterval(timer);
  const resume = () => {
    pause();
    if (stopped) return;
    timer = setInterval(() => {
      active = (active + 1) % count;
      show(active);
    }, 3800);
  };

  const pick = (index: number) => {
    stopped = true;
    pause();
    active = index;
    show(active);
  };

  show(active);
  resume();

  return {
    pause,
    resume,
    pick,
    step: (by: -1 | 1) => pick((active + by + count) % count),
  };
}
