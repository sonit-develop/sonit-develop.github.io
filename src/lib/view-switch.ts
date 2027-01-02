export const views = ['list', 'tile', 'full'] as const;
export type View = (typeof views)[number];

const names: Record<View, string> = { list: '리스트', tile: '타일', full: '풀스크린' };

export function nextView(view: View): View {
  return views[(views.indexOf(view) + 1) % views.length];
}

export function viewFromHash(hash: string): View {
  return views.find((view) => `#${view}` === hash) ?? 'list';
}

export function switchLabel(view: View): string {
  return `지금 ${names[view]} 보기, 누르면 ${names[nextView(view)]} 보기`;
}

/** 처음 온 방문인지 알려 주고 다음부터는 false. 저장이 막히면 매번 처음으로 본다. */
export function firstVisit(storage: () => Pick<Storage, 'getItem' | 'setItem'>): boolean {
  try {
    const store = storage();
    if (store.getItem('view-hint')) return false;
    store.setItem('view-hint', 'seen');
  } catch {
    // 안내를 한 번 더 보여 줄 뿐이라 그대로 진행한다.
  }
  return true;
}
