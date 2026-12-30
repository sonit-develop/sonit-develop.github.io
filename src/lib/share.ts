export type ShareResult = 'shared' | 'cancelled' | 'copied' | 'manual';

/** 공유 창 → 주소 복사 → 직접 복사 순서로 시도한다. */
export async function sharePage(
  data: { title: string; url: string },
  nav: Pick<Navigator, 'share' | 'clipboard'>,
): Promise<ShareResult> {
  if (typeof nav.share === 'function') {
    try {
      await nav.share(data);
      return 'shared';
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return 'cancelled';
    }
  }
  try {
    await nav.clipboard.writeText(data.url);
    return 'copied';
  } catch {
    return 'manual';
  }
}
