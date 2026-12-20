import type { APIRoute } from 'astro';
import { skills } from '../../../../data/repository';
export function getStaticPaths() { return skills.map(skill => ({ params: { domain: skill.domain, skill: skill.name }, props: { raw: skill.raw } })); }
export const GET: APIRoute = ({ props }) => new Response(props.raw, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
