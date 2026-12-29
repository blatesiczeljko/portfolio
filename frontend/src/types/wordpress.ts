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
  acf?: {
    display_order?: number | string | null
  }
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

export interface AcfImage {
  id: number
  url: string
  alt: string
  width: number
  height: number
  sizes: Record<string, string | number>
}

export interface HomeFields {
  hero_greeting: string
  hero_intro: string
  hero_photo: AcfImage | false | null
  full_name: string
  job_title: string
  bio: string
  contact_location: string
  upwork_url: string
  linkedin_url: string
}

export interface WpHomePage {
  acf: HomeFields
}