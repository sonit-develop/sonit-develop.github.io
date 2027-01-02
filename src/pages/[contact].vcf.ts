import type { APIRoute, GetStaticPaths } from 'astro';
import { card } from '../config/card';
import { buildVcard } from '../lib/contact';
import { siteUrl } from '../lib/site-url';

// 연락처 저장을 껐을 때는 파일도 만들지 않는다.
export const getStaticPaths: GetStaticPaths = () => (card.saveContact ? [{ params: { contact: 'contact' } }] : []);

export const GET: APIRoute = ({ site }) =>
  new Response(buildVcard(card, siteUrl(site!.href, import.meta.env.BASE_URL)), {
    headers: { 'Content-Type': 'text/vcard; charset=utf-8' },
  });
