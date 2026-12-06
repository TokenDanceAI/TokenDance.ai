import type { APIRoute } from 'astro';
import { blogFeed } from '../../lib/content';
export const GET: APIRoute = ({ site }) => blogFeed('zh', site!);
