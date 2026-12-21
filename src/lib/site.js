import { localizeHref } from '$lib/paraglide/runtime'

export const SITE_URL = 'https://www.johannesaas.dev'
export const SITE_NAME = 'Johannes Aas'

export const socials = {
	github: 'https://github.com/johannes-aas',
	linkedin: 'https://www.linkedin.com/in/johannes-hansen-aas/'
}

export const absoluteUrl = (path) => new URL(path, SITE_URL).href

export const localizedUrl = (path, locale) =>
	absoluteUrl(localizeHref(path, { locale }).replace(/(.)\/$/, '$1'))

const noindexPaths = ['/design', '/blog']

export const isNoindex = (path) => noindexPaths.some((p) => path === p || path.startsWith(`${p}/`))
