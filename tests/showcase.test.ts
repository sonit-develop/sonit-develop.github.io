import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { sideOf, slot, startShowcase } from '../src/lib/showcase';

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

test('고른 업종이 가운데, 앞뒤 업종이 양옆에 온다', () => {
  expect([0, 1, 2, 3].map((i) => slot(i, 0, 4))).toEqual([0, 1, 2, -1]);
  expect([0, 1, 2, 3].map((i) => slot(i, 3, 4))).toEqual([1, 2, -1, 0]);
});

test('3.8초마다 다음 업종으로 넘어간다', () => {
  const show = vi.fn();
  startShowcase({ count: 4, reduced: false, show });
  vi.advanceTimersByTime(3800 * 4);
  expect(show.mock.calls.flat()).toEqual([0, 1, 2, 3, 0]);
});

test('직접 고르면 그 업종에서 멈춘다', () => {
  const show = vi.fn();
  const showcase = startShowcase({ count: 4, reduced: false, show });
  vi.advanceTimersByTime(3800);
  showcase.pick(2);
  vi.advanceTimersByTime(20_000);
  expect(show.mock.calls.flat()).toEqual([0, 1, 2]);
});

test('움직임 줄이기를 켜면 저절로 넘어가지 않지만 고를 수는 있다', () => {
  const show = vi.fn();
  const showcase = startShowcase({ count: 4, reduced: true, show });
  vi.advanceTimersByTime(20_000);
  expect(show.mock.calls).toEqual([[0]]);
  showcase.pick(3);
  expect(show).toHaveBeenLastCalledWith(3);
});

test('화면 위에 머무는 동안 멈추고, 벗어나면 이어진다', () => {
  const show = vi.fn();
  const showcase = startShowcase({ count: 4, reduced: false, show });
  showcase.pause();
  vi.advanceTimersByTime(20_000);
  expect(show.mock.calls.flat()).toEqual([0]);
  showcase.resume();
  showcase.resume();
  vi.advanceTimersByTime(3800);
  expect(show.mock.calls.flat()).toEqual([0, 1]);
});

test('직접 고른 뒤나 움직임 줄이기에서는 벗어나도 다시 움직이지 않는다', () => {
  const show = vi.fn();
  const picked = startShowcase({ count: 4, reduced: false, show });
  picked.pick(2);
  picked.resume();
  startShowcase({ count: 4, reduced: true, show }).resume();
  vi.advanceTimersByTime(20_000);
  expect(show.mock.calls.flat()).toEqual([0, 2, 0]);
});

test('가운데 화면의 왼쪽은 -1, 오른쪽은 1, 안쪽은 0이다', () => {
  const center = { middle: 200, width: 100 };
  expect([149, 150, 200, 250, 251].map((x) => sideOf(x, center))).toEqual([-1, 0, 0, 0, 1]);
});

test('앞뒤로 넘기면 끝에서 이어지고, 자동 넘김은 멈춘다', () => {
  const show = vi.fn();
  const showcase = startShowcase({ count: 4, reduced: false, show });
  showcase.step(-1);
  showcase.step(-1);
  showcase.step(1);
  showcase.step(1);
  vi.advanceTimersByTime(20_000);
  expect(show.mock.calls.flat()).toEqual([0, 3, 2, 3, 0]);
});

test('고른 업종이나 저절로 넘어간 업종에서 이어서 넘긴다', () => {
  const show = vi.fn();
  const showcase = startShowcase({ count: 4, reduced: false, show });
  vi.advanceTimersByTime(3800);
  showcase.step(1);
  showcase.pick(0);
  showcase.step(1);
  expect(show.mock.calls.flat()).toEqual([0, 1, 2, 0, 1]);
});
