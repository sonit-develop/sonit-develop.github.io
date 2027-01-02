import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import jsQR from 'jsqr';
import sharp from 'sharp';
import { beforeAll, expect, test } from 'vitest';
import { card } from '../src/config/card';
import { samples } from '../src/config/samples';
import { contactLink } from '../src/lib/contact';

// GitHub Pages의 /저장소이름/ 아래에 올라간 상태로 한 번 빌드해서 결과를 검사한다.
const out = '.test-dist';
let html = '';
const decode = (s: string) =>
  s.replace(/&(?:lt|#60);/g, '<').replace(/&(?:gt|#62);/g, '>').replace(/&(?:quot|#34);/g, '"').replace(/&#39;/g, "'").replace(/&(?:amp|#38);/g, '&');

beforeAll(() => {
  // Vitest가 넣는 BASE_URL이 섞이면 Astro의 주소 설정을 덮어쓴다.
  const { BASE_URL: _, ...env } = process.env;
  execFileSync(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build', '--outDir', out], {
    env: { ...env, NODE_ENV: 'production', SITE_ORIGIN: 'https://x.github.io', BASE_PATH: '/card' },
    stdio: 'pipe',
  });
  html = readFileSync(`${out}/index.html`, 'utf8');
}, 60_000);

test('소개와 샘플 안내, 모든 업종이 보인다', () => {
  const body = html.replace(/<script[\s\S]*?<\/script>/g, '');
  expect(decode(html)).toContain(`>${card.tagline}</h1>`);
  expect(html).toContain('가상의 가게로 만든 샘플 화면입니다');
  expect(body.match(/data-phone/g)).toHaveLength(card.shops.length);
  expect(body.match(/data-shop/g)).toHaveLength(card.shops.length);
});

test('양옆 가게 화면은 누를 수 있고, 그 안의 버튼만 막혀 있다', () => {
  const body = html.replace(/<script[\s\S]*?<\/script>/g, '');
  const phones = body.match(/<div[^>]*data-phone[^>]*>/g)!;
  const screens = body.match(/<div[^>]*data-screen[^>]*>/g) ?? [];
  expect(phones.filter((tag) => /\sinert/.test(tag))).toEqual([]);
  expect(screens.map((tag) => /\sinert/.test(tag))).toEqual(card.shops.map((_, i) => i !== 0));
});

test('설정에 값이 있을 때만 버튼과 검색 차단이 나타난다', () => {
  expect(html.includes('data-contact')).toBe(contactLink(card) !== null);
  expect(html.includes('data-portfolio')).toBe(card.portfolioUrl.trim() !== '');
  expect(html.includes('content="noindex"')).toBe(card.draft);
  expect(html.includes('임시 내용입니다')).toBe(card.draft);
});

test('이메일 주소는 문의 팝업에만 보이고 문의하기 버튼에 연결된다', () => {
  const text = decode(html.replace(/<(script|style|dialog)[\s\S]*?<\/\1>/g, '').replace(/<[^>]*>/g, ' '));
  expect(text).toContain('문의하기');
  expect(text).not.toContain(card.email);
  expect(html.match(/<a[^>]*data-contact[^>]*>/)![0]).toContain(`href="${contactLink(card)}"`);
});

test('모든 파일 주소에 저장소 이름이 붙는다', () => {
  const paths = [...html.matchAll(/(?:src|href)="(\/[^"]+)"/g)].map((m) => m[1]);
  expect(paths.length).toBeGreaterThan(4);
  for (const p of paths) expect(p).toMatch(/^\/card\//);
});

test('사진과 글씨체를 외부에서 불러오지 않는다', () => {
  expect(html).not.toMatch(/(src|srcset)="[^"]*https?:\/\//);
  expect(html).not.toMatch(/<link[^>]+rel="stylesheet"[^>]+href="https?:\/\//);
});

test('QR을 찍으면 공개 주소가 나온다', async () => {
  const svg = html.match(/data-qr[^>]*>\s*(<svg[\s\S]*?<\/svg>)/)![1];
  const { data, info } = await sharp(Buffer.from(svg), { density: 300 })
    .resize(400, 400)
    .flatten({ background: '#fff' })
    .extend({ top: 40, bottom: 40, left: 40, right: 40, background: '#fff' })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  expect(jsQR(new Uint8ClampedArray(data), info.width, info.height)?.data).toBe('https://x.github.io/card/');
});

test('모든 문의 버튼이 같은 안내 팝업을 연다', () => {
  const pages = ['', ...samples.map((s) => `${s.id}/`)];
  for (const path of pages) {
    const page = decode(readFileSync(`${out}/${path}index.html`, 'utf8'));
    const popup = page.match(/<dialog[^>]*data-contact-dialog[\s\S]*?<\/dialog>/)?.[0] ?? '';
    const text = popup.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
    expect(text, path).toContain(`관련 문의는 ${card.email} 복사 메일로 문의 주시면 친절하게 상담해 드리겠습니다`);
    expect(popup, path).not.toContain('메일 쓰기');
    // 팝업 밖의 메일 링크는 모두 팝업을 연다.
    const links = page.replace(popup, '').match(/<a[^>]*href="mailto:[^>]*>/g)!;
    const flow = samples.find((s) => path === `${s.id}/`)?.flow;
    expect(links, path).toHaveLength(flow ? 2 : 1);
    for (const link of links) expect(link, path).toContain('data-contact');
  }
});

test('연락처 저장은 설정에서 켰을 때만 버튼과 파일이 생긴다', () => {
  expect(html.includes('href="/card/contact.vcf"')).toBe(card.saveContact);
  expect(existsSync(`${out}/contact.vcf`)).toBe(card.saveContact);
  if (card.saveContact) expect(readFileSync(`${out}/contact.vcf`, 'utf8')).toContain('URL:https://x.github.io/card/\r\n');
});

test('링크를 붙이면 보이는 미리보기 정보가 있다', async () => {
  expect(html).toContain('property="og:image" content="https://x.github.io/card/og.png"');
  expect(html).toContain('property="og:url" content="https://x.github.io/card/"');
  expect(decode(html)).toContain(`property="og:title" content="${card.name} | ${card.tagline}"`);
  const { width, height } = await sharp(`${out}/og.png`).metadata();
  expect([width, height]).toEqual([1200, 630]);
});

test('페이지가 있는 업종만 명함에서 눌러 들어간다', () => {
  const links = [...html.matchAll(/<a[^>]*data-sample[^>]*>/g)].map((m) => m[0].match(/href="([^"]*)"/)![1]);
  expect(links).toEqual(card.shops.filter((s) => samples.some((x) => x.id === s.id)).map((s) => `/card/${s.id}/`));
});

test('샘플 페이지에 세 가지 보기, 모든 메뉴, 샘플 안내가 있다', () => {
  for (const s of samples) {
    const page = decode(readFileSync(`${out}/${s.id}/index.html`, 'utf8'));
    for (const view of ['list', 'tile', 'full']) {
      const part = page.match(new RegExp(`data-for="${view}"[\\s\\S]*?<!--/${view}-->`))?.[0] ?? '';
      for (const item of s.items) expect(part, `${s.id} ${view} ${item.name}`).toContain(item.name);
      expect(part).toContain('가상의 가게로 만든 샘플 화면입니다');
    }
    expect(page).toContain('눌러서 다른 스타일 보기');
    expect(page).toContain(`>${s.listTitle}</h2>`);
    // 사진의 중심을 정한 항목은 리스트, 타일, 풀스크린 큰 사진과 작은 사진에 모두 적용된다.
    const focused = s.items.filter((item) => item.focus).length;
    expect(page.match(/object-position:\s*\d+%/g) ?? []).toHaveLength(focused * (s.flow ? 5 : 4));
    expect(page).toContain('href="/card/"');
    expect(page.includes('data-contact')).toBe(contactLink(card) !== null);
    expect(page).toContain(`rel="canonical" href="https://x.github.io/card/${s.id}/"`);
    expect(page).not.toMatch(/(src|srcset)="[^"]*https?:\/\//);
  }
});

test('예약, 주문, 신청 화면은 체험용임을 알리고 개인정보를 입력받지 않는다', () => {
  expect(Object.fromEntries(samples.map((s) => [s.id, s.flow]))).toEqual({ cafe: undefined, salon: 'booking', flower: 'order', studio: 'class' });
  const words = { booking: ['예약하기', '실제로 예약되지 않으며'], order: ['주문하기', '실제로 주문되거나 결제되지 않으며'], class: ['수업 신청', '실제로 신청되지 않으며'] };
  for (const s of samples) {
    const page = decode(readFileSync(`${out}/${s.id}/index.html`, 'utf8'));
    if (!s.flow) {
      expect(page).not.toMatch(/<dialog(?![^>]*data-contact-dialog)/);
      continue;
    }
    const [action, notice] = words[s.flow];
    expect(card.shops.find((shop) => shop.id === s.id)!.button).toBe(action);
    const dialog = page.match(/<dialog[\s\S]*?<\/dialog>/)![0];
    expect(dialog).toContain(`${notice}, 고른 내용은 저장되지 않습니다`);
    expect(dialog).not.toMatch(/<(input|textarea|form)/);
    for (const item of s.items) {
      if (s.flow !== 'order') expect(item.minutes, item.name).toBeGreaterThan(0);
      expect(page.match(new RegExp(`aria-label="${item.name} ${action}"`, 'g')), item.name).toHaveLength(2);
    }
  }
});

test('기수로 신청하는 수업은 세 가지 보기와 고르기 화면에 접수 상태 자리가 있다', () => {
  const page = decode(readFileSync(`${out}/studio/index.html`, 'utf8'));
  samples.find((s) => s.id === 'studio')!.items.forEach((item, i) => {
    const count = page.match(new RegExp(`data-status="${i}"`, 'g'))?.length ?? 0;
    expect(count, item.name).toBe(item.cohorts ? 4 : 0);
  });
});
