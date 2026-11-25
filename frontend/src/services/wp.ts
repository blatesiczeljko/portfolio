import type { WpCategory, WpPage, WpPost } from '@/types/wordpress'

const WP = import.meta.env.VITE_WP_API

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${WP}${path}`)
  if (!res.ok) throw new Error(`WP API error: ${res.status}`)
  return res.json() as Promise<T>
}

export async function getProjects(): Promise<WpPost[]> {
  const cats = await get<WpCategory[]>('/categories?slug=projects')
  const cat = cats[0]
  if (!cat) return []
  return get<WpPost[]>(`/posts?categories=${cat.id}&_embed&per_page=50`)
}

export async function getProject(slug: string): Promise<WpPost | null> {
  const posts = await get<WpPost[]>(`/posts?slug=${encodeURIComponent(slug)}&_embed`)
  return posts[0] ?? null
}

export async function getPage(slug: string): Promise<WpPage | null> {
  const pages = await get<WpPage[]>(`/pages?slug=${encodeURIComponent(slug)}`)
  return pages[0] ?? null
}

export function featuredImage(post: WpPost): string | undefined {
  return post._embedded?.['wp:featuredmedia']?.[0]?.source_url
}