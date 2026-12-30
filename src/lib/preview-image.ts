import sharp from 'sharp';

// 카카오톡 등에 링크를 붙였을 때 보이는 1200×630 이미지. 빌드할 때마다 현재 소개 문구로 만든다.
const fontfile = 'node_modules/wanted-sans/fonts/ttf/WantedSans-Bold.ttf';
const escapeMarkup = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// 한글은 글자마다 줄이 바뀔 수 있어서, 단어 안의 글자를 보이지 않는 문자로 붙여 둔다.
const keepWords = (s: string) => s.replace(/(\S)(?=\S)/gu, '$1\u2060');

const text = (value: string, size: number, color: string, width?: number) =>
  sharp({
    text: {
      text: `<span foreground="${color}" letter_spacing="${Math.round(size * -25)}">${escapeMarkup(keepWords(value))}</span>`,
      font: `Wanted Sans Bold ${size}`,
      fontfile,
      width,
      wrap: 'word',
      rgba: true,
      dpi: 72,
      spacing: Math.round(size * 0.12),
    },
  })
    .png()
    .toBuffer({ resolveWithObject: true });

/** 정해진 자리에 들어갈 때까지 글자를 줄인다. */
async function headline(value: string) {
  let size = 82;
  let result = await text(value, size, '#111111', 540);
  while ((result.info.height > 500 || result.info.width > 540) && size > 24) {
    size -= 6;
    result = await text(value, size, '#111111', 540);
  }
  if (result.info.height <= 500 && result.info.width <= 540) return result;
  // 그래도 넘치면 앞부분만 보여 준다.
  const data = await sharp(result.data)
    .extract({ left: 0, top: 0, width: Math.min(540, result.info.width), height: Math.min(500, result.info.height) })
    .png()
    .toBuffer({ resolveWithObject: true });
  return data;
}

const box = (w: number, h: number, r: number, fill: string) =>
  Buffer.from(`<svg width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${r}" fill="${fill}"/></svg>`);

async function phone(name: string, w: number, h: number) {
  const border = 9;
  const [iw, ih] = [w - border * 2, h - border * 2];
  const shade = Buffer.from(
    `<svg width="${iw}" height="${ih}"><defs><linearGradient id="g" x2="0" y2="1"><stop offset=".4" stop-opacity="0"/><stop offset="1" stop-opacity=".65"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`,
  );
  const photo = await sharp(`src/assets/shops/${name}.jpg`)
    .resize(iw, ih)
    .composite([{ input: shade }, { input: box(iw, ih, 40, '#fff'), blend: 'dest-in' }])
    .png()
    .toBuffer();
  return sharp(box(w, h, 48, '#111'))
    .composite([{ input: photo, left: border, top: border }])
    .png()
    .toBuffer();
}

export async function renderPreview(tagline: string): Promise<Buffer> {
  const [left, right, center, sample, title] = await Promise.all([
    phone('studio', 212, 450),
    phone('salon', 212, 450),
    phone('cafe', 262, 554),
    text('천천히,\n한 잔', 38, '#ffffff'),
    headline(tagline),
  ]);
  return sharp({ create: { width: 1200, height: 630, channels: 3, background: '#d9e0d6' } })
    .composite([
      { input: left, left: 640, top: 90 },
      { input: right, left: 948, top: 90 },
      { input: center, left: 769, top: 38 },
      { input: sample.data, left: 800, top: 462 },
      { input: title.data, left: 72, top: Math.round((630 - title.info.height) / 2) },
    ])
    .png({ palette: true })
    .toBuffer();
}
