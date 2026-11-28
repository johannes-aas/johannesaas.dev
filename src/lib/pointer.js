import { MediaQuery } from 'svelte/reactivity'

// keep in sync with the fine-pointer variant in src/styles/base.css
export const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'

// true on devices with a real cursor; false on touch and during SSR
export const finePointer = new MediaQuery(FINE_POINTER_QUERY, false)

/*
	Safari leaves the native arrow up after a View Transition until the pointer moves. Changing
	any cursor value makes WebKit re-check the cursor in place; the read flushes the change.
*/
export function refreshNativeCursor() {
	const html = document.documentElement
	if (!html.classList.contains('safari')) return
	html.style.setProperty('cursor', 'auto', 'important')
	void getComputedStyle(html).cursor
	html.style.removeProperty('cursor')
}
