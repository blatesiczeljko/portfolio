export interface Rendered {
  rendered: string
}

export interface WpMedia {
  source_url: string
  alt_text?: string
}

export interface WpPost {
  id: number
  slug: string
  date: string
  title: Rendered
  excerpt: Rendered
  content: Rendered
  _embedded?: {
    'wp:featuredmedia'?: WpMedia[]
  }
}

export interface WpPage {
  id: number
  slug: string
  title: Rendered
  content: Rendered
}

export interface WpCategory {
  id: number
  slug: string
  name: string
}