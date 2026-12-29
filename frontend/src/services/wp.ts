import type { WpCategory, WpPage, WpPost, WpHomePage, HomeFields, AcfImage } from '@/types/wordpress'

const WP = import.meta.env.VITE_WP_API

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${WP}${path}`)
  if (!res.ok) throw new Error(`WP API error: ${res.status}`)
  return res.json() as Promise<T>
}

function projectOrder(p: WpPost): number {
  const n = Number(p.acf?.display_order)
  return Number.isFinite(n) && n > 0 ? n : Number.MAX_SAFE_INTEGER
}

export async function getProjects(): Promise<WpPost[]> {
  const cats = await get<WpCategory[]>('/categories?slug=projects')
  const cat = cats[0]
  if (!cat) return []
  const posts = await get<WpPost[]>(`/posts?categories=${cat.id}&_embed&per_page=50`)
  return posts.sort((a, b) => projectOrder(a) - projectOrder(b))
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

export async function getHome(): Promise<HomeFields | null> {
  const pages = await get<WpHomePage[]>('/pages?slug=home&acf_format=standard&_fields=acf')
  return pages[0]?.acf ?? null
}

export function acfSrcset(img: AcfImage): string {
  const names = ['medium', 'medium_large', 'large', '1536x1536']
  return names
    .filter((n) => typeof img.sizes[n] === 'string')
    .map((n) => `${img.sizes[n]} ${img.sizes[`${n}-width`]}w`)
    .join(', ')
}