import type { APIRoute } from 'astro';
import markdown from '../../content/pages/japan-2026.md?raw';

export const GET: APIRoute = () =>
  new Response(markdown, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
