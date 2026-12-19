import { browser, dev } from '$app/environment'
import { injectAnalytics } from '@vercel/analytics/sveltekit'

const OPT_OUT_KEY = 'va-disable'

// visit any page with ?va-disable=1 to stop counting this browser, ?va-disable=0 to count it again
function isOptedOut() {
	try {
		const param = new URLSearchParams(window.location.search).get(OPT_OUT_KEY)
		if (param === '1') localStorage.setItem(OPT_OUT_KEY, '1')
		if (param === '0') localStorage.removeItem(OPT_OUT_KEY)
		return localStorage.getItem(OPT_OUT_KEY) !== null
	} catch {
		return false
	}
}

export function initAnalytics() {
	if (!browser) return
	const optedOut = isOptedOut()
	injectAnalytics({
		mode: dev ? 'development' : 'production',
		beforeSend: (event) => (optedOut ? null : event)
	})
}
