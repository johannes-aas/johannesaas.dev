<script>
	import { resolve } from '$app/paths'
	import { page } from '$app/state'
	import { locales, localizeHref } from '$lib/paraglide/runtime'
	import '../app.css'
	import favicon from '$lib/assets/favicon.svg'
	import { dev } from '$app/environment'
	import { injectAnalytics } from '@vercel/analytics/sveltekit'
	import { onNavigate, afterNavigate } from '$app/navigation'
	import { fly } from 'svelte/transition'
	import { cubicInOut } from 'svelte/easing'
	import { prefersReducedMotion } from 'svelte/motion'
	import Header from '$lib/components/header.svelte'
	import Footer from '$lib/components/footer.svelte'
	import GridLine from '$lib/components/grid-line.svelte'
	import CustomCursor from '$lib/components/custom-cursor.svelte'
	import { openPanelCount, mobileMenuOpen } from '$lib/stores/panelState'
	import { finePointer, refreshNativeCursor } from '$lib/pointer.js'

	injectAnalytics({ mode: dev ? 'development' : 'production' })

	let { children } = $props()
	let mainEl

	// lock page scroll while any header panel is open
	$effect(() => {
		document.body.style.overflow = $openPanelCount > 0 ? 'hidden' : ''
	})

	/*
		Page-nav wipe: a line sweeps down erasing the old `main`, then the new page fades in.
		Clip and line are written together per rAF so they can't drift apart under load.
		See src/styles/view-transitions.css.
	*/
	const WIPE_DURATION = 900
	const FADE_DURATION = 500
	const FADE_DELAY = WIPE_DURATION - 300
	const FADE_RISE = '-16px'

	const easeInOutCubic = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

	/*
		Touch devices get no View Transition: snapshots glitch while the mobile URL bar resizes
		the viewport. The new page's content just flies in (see markup), with no snapshot involved.
		The {#key} remounts the page on every pathname change on all devices; on desktop the
		duration is 0 and the wipe animates instead.
	*/
	const pageIntro = $derived({
		y: FADE_RISE,
		duration: finePointer.current || prefersReducedMotion.current ? 0 : FADE_DURATION,
		easing: cubicInOut
	})

	afterNavigate(() => {
		$mobileMenuOpen = false
	})

	// resolves once the visual viewport stops resizing, i.e. the mobile URL bar has finished animating
	function viewportSettled(quiet = 100, max = 400) {
		return new Promise((done) => {
			const vv = window.visualViewport
			let quietTimer
			const finish = () => {
				vv?.removeEventListener('resize', onResize)
				clearTimeout(quietTimer)
				clearTimeout(maxTimer)
				requestAnimationFrame(() => done())
			}
			const onResize = () => {
				clearTimeout(quietTimer)
				quietTimer = setTimeout(finish, quiet)
			}
			const maxTimer = setTimeout(finish, max)
			vv?.addEventListener('resize', onResize)
			onResize()
		})
	}

	/*
		Leaving from the open menu skips the wipe; the menu's own close wipe reveals the new page.
		Scrolling to the top happens first, hidden behind the menu, and waits for the URL bar to
		settle: scrolling in the same frame as the page swap leaves phones short of the top.
	*/
	onNavigate(async (navigation) => {
		if ($mobileMenuOpen) {
			if (window.scrollY > 0) {
				window.scrollTo(0, 0)
				await viewportSettled()
			}
			$mobileMenuOpen = false
			return
		}

		if (!finePointer.current || !document.startViewTransition || prefersReducedMotion.current)
			return

		const oldRect = mainEl?.getBoundingClientRect()
		const oldTop = oldRect?.top ?? 0
		const oldHeight = oldRect?.height ?? 0

		return new Promise((resolve) => {
			const html = document.documentElement
			html.style.setProperty('--wipe-width', `${oldRect?.width ?? 0}px`)

			let rafId
			const transition = document.startViewTransition(async () => {
				resolve()
				await navigation.complete
			})
			transition.finished.finally(() => {
				cancelAnimationFrame(rafId)
				html.style.removeProperty('--wipe-width')
				html.style.removeProperty('--wipe-height')
				html.style.removeProperty('--wipe-offset')
				html.style.removeProperty('--wipe-clip')
				html.style.removeProperty('--wipe-line')
				refreshNativeCursor()
			})
			transition.ready
				.then(() => {
					// DOM has swapped and the scroll has reset, so mainEl is the new page at the top
					const newRect = mainEl?.getBoundingClientRect()
					const newTop = newRect?.top ?? 0
					const newHeight = newRect?.height ?? 0
					html.style.setProperty('--wipe-height', `${Math.max(oldHeight, newHeight)}px`)
					// the group sits where the new page is; pull the old snapshot back to where it was on screen
					html.style.setProperty('--wipe-offset', `${oldTop - newTop}px`)

					// sweep only what's on screen below the sticky header, in viewport px
					const from = Math.max(oldTop, newTop)
					const to = Math.max(
						from,
						Math.min(window.innerHeight, Math.max(oldTop + oldHeight, newTop + newHeight))
					)
					const setWipe = (progress) => {
						const y = from + (to - from) * easeInOutCubic(progress)
						html.style.setProperty('--wipe-clip', `${y - oldTop}px`)
						html.style.setProperty('--wipe-line', `${y - newTop}px`)
					}
					setWipe(0)

					let start = null
					const tick = (now) => {
						if (start === null) start = now
						const progress = Math.min(1, (now - start) / WIPE_DURATION)
						setWipe(progress)
						if (progress < 1) rafId = requestAnimationFrame(tick)
					}
					rafId = requestAnimationFrame(tick)

					html.animate(
						{ opacity: [0, 1], transform: [`translateY(${FADE_RISE})`, 'translateY(0)'] },
						{
							duration: FADE_DURATION,
							delay: FADE_DELAY,
							easing: 'ease-in-out',
							fill: 'both',
							pseudoElement: '::view-transition-new(page-content)'
						}
					)
				})
				.catch(() => {})
		})
	})
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<CustomCursor />

<div class="flex min-h-screen flex-col overflow-x-clip bg-body">
	<div class="mx-auto flex w-full max-w-6xl flex-1 flex-col border-x border-border-subtle">
		<div
			class="sticky top-0 z-30 -mx-px border-x border-border-subtle bg-body [view-transition-name:site-header] in-[.theme-fade]:[view-transition-name:none]"
		>
			<GridLine />
			<Header />
			<GridLine />
		</div>
		<main
			bind:this={mainEl}
			class="relative isolate grow [view-transition-name:page-content] in-[.theme-fade]:[view-transition-name:none]"
		>
			<div
				class="pointer-events-none absolute inset-x-0 -top-px h-px bg-border-subtle [view-transition-name:wipe-line] in-[.theme-fade]:[view-transition-name:none]"
				aria-hidden="true"
			></div>
			{#key page.url.pathname}
				<div in:fly={pageIntro}>
					{@render children?.()}
				</div>
			{/key}
		</main>
		<GridLine
			class="[view-transition-name:footer-divider] in-[.theme-fade]:[view-transition-name:none]"
		/>
		<Footer />
		<GridLine />
	</div>
</div>

<div class="hidden">
	{#each locales as locale (locale)}
		<a href={resolve(localizeHref(page.url.pathname, { locale }))}>{locale}</a>
	{/each}
</div>
