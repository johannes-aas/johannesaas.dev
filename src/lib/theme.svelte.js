import { prefersReducedMotion } from 'svelte/motion'
import { refreshNativeCursor } from '$lib/pointer.js'

// ordered lightest to darkest; keep in sync with the inline script in src/app.html
export const themeIds = ['theme-1', 'theme-2', 'theme-3', 'theme-4', 'theme-5', 'theme-6']

export const theme = $state({ index: 0, fading: false })

let fade

export function initTheme() {
	const saved = themeIds.indexOf(localStorage.getItem('theme'))
	const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches
		? themeIds.length - 1
		: 0
	applyTheme(saved === -1 ? preferred : saved, false)
}

export function setTheme(i) {
	if (i === theme.index) return
	localStorage.setItem('theme', themeIds[i])
	applyTheme(i)
}

/*
	Cross-fade as a view transition (see src/styles/view-transitions.css). A switch mid-fade
	swaps under the live new snapshot instead of restarting, so stepping through themes stays
	one continuous fade rather than jumping. While `fading`, every click lands on <html>.
*/
function applyTheme(i, animate = true) {
	theme.index = i
	if (fade) return fade.updateCallbackDone.then(swapTheme)
	if (!animate || !document.startViewTransition || prefersReducedMotion.current) return swapTheme()

	const html = document.documentElement
	html.classList.add('theme-fade')
	theme.fading = true
	fade = document.startViewTransition(swapTheme)
	fade.finished.finally(() => {
		html.classList.remove('theme-fade')
		theme.fading = false
		fade = null
		refreshNativeCursor()
	})
}

function swapTheme() {
	const html = document.documentElement
	html.classList.remove(...themeIds)
	html.classList.add(themeIds[theme.index])
	syncThemeColor(html)
}

// mobile browsers tint their chrome from <meta name="theme-color">, which CSS can't reach
function syncThemeColor(html) {
	const meta = document.querySelector('meta[name="theme-color"]')
	if (!meta) return
	const bg = getComputedStyle(html).getPropertyValue('--color-body').trim()
	if (bg) meta.setAttribute('content', bg)
}
