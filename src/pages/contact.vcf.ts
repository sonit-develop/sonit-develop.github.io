import type { APIRoute } from 'astro';
import { card } from '../config/card';
import { buildVcard } from '../lib/contact';
import { siteUrl } from '../lib/site-url';

export const GET: APIRoute = ({ site }) =>
  new Response(buildVcard(card, siteUrl(site!.href, import.meta.env.BASE_URL)), {
    headers: { 'Content-Type': 'text/vcard; charset=utf-8' },
  });
