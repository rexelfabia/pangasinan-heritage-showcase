// Shared data contract for every heritage site.
// Components depend on this TYPE, not on where the data comes from,
// so the JSON file can later be replaced by a headless CMS without
// touching any component.
export type HeritageCategory = 'Nature' | 'Landmark' | 'Faith' | 'Wellness'

export interface HeritageSite {
  slug: string
  name: string
  town: string
  category: HeritageCategory
  summary: string
  description: string
  image: string
  imageAlt: string
  highlights: string[]
  bestTime: string
  featured?: boolean
}
