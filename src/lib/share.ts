export type ShareResult = 'shared' | 'cancelled' | 'copied' | 'manual';

/** 복사했으면 true, 브라우저가 막으면 false */
export async function copyText(text: string, nav: Pick<Navigator, 'clipboard'>): Promise<boolean> {
  try {
    await nav.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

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
  return (await copyText(data.url, nav)) ? 'copied' : 'manual';
}
