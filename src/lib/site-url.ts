/** 명함의 공개 주소. 항상 /로 끝난다. */
export function siteUrl(origin: string, base: string): string {
  const url = new URL(base, origin).href;
  return url.endsWith('/') ? url : `${url}/`;
}
