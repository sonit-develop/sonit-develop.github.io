import { expect, test, vi } from 'vitest';
import { copyText, sharePage } from '../src/lib/share';

const data = { title: '명함', url: 'https://x.github.io/card/' };
const failing = (name: string) => vi.fn().mockRejectedValue(new DOMException('', name));
const browser = (share?: unknown, writeText?: unknown) =>
  ({ share, clipboard: writeText && { writeText } }) as unknown as Navigator;

test('공유 창을 연다', async () => {
  const share = vi.fn().mockResolvedValue(undefined);
  expect(await sharePage(data, browser(share))).toBe('shared');
  expect(share).toHaveBeenCalledWith(data);
});

test('공유 창을 닫으면 조용히 끝낸다', async () => {
  const writeText = vi.fn();
  expect(await sharePage(data, browser(failing('AbortError'), writeText))).toBe('cancelled');
  expect(writeText).not.toHaveBeenCalled();
});

test('공유 기능이 없으면 주소를 복사한다', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  expect(await sharePage(data, browser(undefined, writeText))).toBe('copied');
  expect(writeText).toHaveBeenCalledWith(data.url);
});

test('공유가 막히면 주소를 복사한다', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  expect(await sharePage(data, browser(failing('NotAllowedError'), writeText))).toBe('copied');
});

test('공유와 복사가 모두 안 되면 직접 복사하게 한다', async () => {
  expect(await sharePage(data, browser())).toBe('manual');
  expect(await sharePage(data, browser(undefined, failing('NotAllowedError')))).toBe('manual');
});

test('글자를 복사하고, 막히면 실패를 알려 준다', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  expect(await copyText('a@b.kr', browser(undefined, writeText))).toBe(true);
  expect(writeText).toHaveBeenCalledWith('a@b.kr');
  expect(await copyText('a@b.kr', browser())).toBe(false);
  expect(await copyText('a@b.kr', browser(undefined, failing('NotAllowedError')))).toBe(false);
});
