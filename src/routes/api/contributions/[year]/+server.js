import { error, json } from '@sveltejs/kit'
import { getYear } from 'date-fns'
import { getContributions } from '$lib/server/github.js'

// GitHub launched in 2008
const FIRST_YEAR = 2008
const LAST_YEAR = 'last'

const HOUR = 60 * 60
const DAY = HOUR * 24

export async function GET({ params, fetch, setHeaders }) {
	const last = params.year === LAST_YEAR
	const year = Number(params.year)
	const thisYear = getYear(new Date())
	if (!last && (!Number.isInteger(year) || year < FIRST_YEAR || year > thisYear)) error(404)

	const contributions = await getContributions(fetch, last ? undefined : year)
	if (!contributions) error(502)

	// a finished year doesn't change; the latest ones are never served stale, as the page shows a
	// placeholder while they load
	const cdn =
		last || year === thisYear
			? `s-maxage=${HOUR}`
			: `s-maxage=${DAY * 30}, stale-while-revalidate=${DAY * 7}`
	setHeaders({ 'cache-control': `public, max-age=${HOUR}, ${cdn}` })

	return json(contributions)
}
