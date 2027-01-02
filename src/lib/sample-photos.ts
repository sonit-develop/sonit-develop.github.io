import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/samples/*/*.jpg', { eager: true });

export function samplePhoto(shop: string, name: string): ImageMetadata {
  const file = files[`../assets/samples/${shop}/${name}.jpg`];
  if (!file) throw new Error(`샘플 사진이 없습니다: ${shop}/${name}.jpg`);
  return file.default;
}

export const won = (price: number) => `${price.toLocaleString('ko-KR')}원`;

export const focusStyle = (item: { focus?: string }) => (item.focus ? `object-position: ${item.focus} 50%` : undefined);
