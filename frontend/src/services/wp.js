const WP = import.meta.env.VITE_WP_API

async function get(path) {
  const res = await fetch(`${WP}${path}`)
  if (!res.ok) throw new Error(`WP API error: ${res.status}`)
  return res.json()
}

export async function getProjects() {
  const cat = await get('/categories?slug=projects')
  if (!cat.length) return []
  return get(`/posts?categories=${cat[0].id}&_embed&per_page=50`)
}

export async function getProject(slug) {
  const posts = await get(`/posts?slug=${encodeURIComponent(slug)}&_embed`)
  return posts[0] ?? null
}

export async function getPage(slug) {
  const pages = await get(`/pages?slug=${encodeURIComponent(slug)}`)
  return pages[0] ?? null
}

export function featuredImage(post) {
  return post?._embedded?.['wp:featuredmedia']?.[0]?.source_url ?? null
}