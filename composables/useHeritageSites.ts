// Data access layer (decoupled content).
// Pages and components ask THIS composable for data; they never import the JSON
// directly. To move content to a headless CMS later, only this file changes.
import sites from '~/content/heritage-sites.json'
import type { HeritageCategory, HeritageSite } from '~/types/heritage'

const allSites = sites as HeritageSite[]

export function useHeritageSites() {
  const categories = [...new Set(allSites.map((s) => s.category))] as HeritageCategory[]

  function getBySlug(slug: string) {
    return allSites.find((s) => s.slug === slug)
  }

  function filter(query: string, category: HeritageCategory | '') {
    const q = query.trim().toLowerCase()
    return allSites.filter((s) => {
      const matchesCategory = !category || s.category === category
      const matchesQuery =
        !q || [s.name, s.town, s.summary, s.category].some((field) => field.toLowerCase().includes(q))
      return matchesCategory && matchesQuery
    })
  }

  return { sites: allSites, categories, getBySlug, filter }
}
