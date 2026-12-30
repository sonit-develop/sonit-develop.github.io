import { defineConfig } from 'astro/config';

// 공개할 때 GitHub Actions가 실제 주소를 넣어 준다.
export default defineConfig({
  site: process.env.SITE_ORIGIN || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  devToolbar: { enabled: false },
});
