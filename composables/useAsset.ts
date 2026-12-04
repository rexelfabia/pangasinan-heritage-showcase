// Builds a URL for a file in /public that also works when the site is served
// from a sub-folder, e.g. GitHub Pages: https://<user>.github.io/<repo>/
// Nuxt prefixes routes (<NuxtLink>) automatically, but NOT plain /public paths,
// so every <img src> and icon link goes through this helper.
export function useAsset(path: string) {
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path
  const base = useRuntimeConfig().app.baseURL || '/'
  return base.replace(/\/+$/, '') + '/' + path.replace(/^\/+/, '')
}
