import type { APIRoute } from 'astro';
import { skills } from '../data/repository';
export const GET: APIRoute = () => new Response(JSON.stringify(skills.map(({ name, title, description, domain, status, url, sourceUrl }) => ({ name, title, description, domain, status, url, markdown: `${url}source.md`, source: sourceUrl }))), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
