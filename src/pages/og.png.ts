import type { APIRoute } from 'astro';
import { card } from '../config/card';
import { renderPreview } from '../lib/preview-image';

export const GET: APIRoute = async () =>
  new Response(new Uint8Array(await renderPreview(card.tagline)), { headers: { 'Content-Type': 'image/png' } });
