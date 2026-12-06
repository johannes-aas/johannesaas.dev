<script>
	import { untrack } from 'svelte'
	import { page } from '$app/state'
	import { deLocalizeHref } from '$lib/paraglide/runtime'
	import { mobileMenuOpen } from '$lib/stores/panelState'

	let { links } = $props()

	let hasOpened = $state(false)

	// Snapshotted on open so the indicator doesn't jump while the menu closes over a navigation.
	let openedPath = $state()
	let indicatorPath = $state()

	$effect.pre(() => {
		if (!$mobileMenuOpen) return
		hasOpened = true
		openedPath = untrack(() => deLocalizeHref(page.url.pathname))
		indicatorPath = openedPath
	})

	$effect(() => {
		document.body.style.overflow = $mobileMenuOpen ? 'hidden' : ''
		return () => {
			document.body.style.overflow = ''
		}
	})

	// Android positions `fixed` against the layout viewport, which ignores the URL bar.
	// Not reset on close, so the close animation doesn't jump mid-play.
	let vvOffsetTop = $state(0)

	$effect(() => {
		if (!$mobileMenuOpen || !window.visualViewport) return
		const vv = window.visualViewport
		const update = () => {
			vvOffsetTop = vv.offsetTop
		}
		update()
		vv.addEventListener('resize', update)
		vv.addEventListener('scroll', update)
		return () => {
			vv.removeEventListener('resize', update)
			vv.removeEventListener('scroll', update)
		}
	})

	function onWindowKeyDown(event) {
		if (event.key === 'Escape') $mobileMenuOpen = false
	}

	function onAnimationEnd(event) {
		if (event.target === event.currentTarget && !$mobileMenuOpen) hasOpened = false
	}

	function isCurrent(href) {
		return deLocalizeHref(href) === deLocalizeHref(page.url.pathname)
	}

	function onLinkClick(event, href) {
		if (isCurrent(href)) {
			event.preventDefault()
			$mobileMenuOpen = false
		} else {
			indicatorPath = deLocalizeHref(href)
		}
	}
</script>

<svelte:window onkeydown={onWindowKeyDown} />

<div
	id="mobile-menu"
	inert={!$mobileMenuOpen}
	onanimationend={onAnimationEnd}
	style:transform={vvOffsetTop ? `translateY(${vvOffsetTop}px)` : undefined}
	class={[
		'fixed inset-x-px top-[calc(--spacing(16)+2px)] bottom-0 z-20 flex flex-col justify-center bg-body px-6 pb-[calc(--spacing(16)+2px)] sm:hidden',
		$mobileMenuOpen ? 'animate-menu-in' : hasOpened ? 'animate-menu-out' : 'invisible'
	]}
>
	{#key $mobileMenuOpen}
		<div
			class={[
				'absolute inset-x-0 h-px animate-menu-line bg-border-subtle',
				$mobileMenuOpen && '-translate-y-px'
			]}
			aria-hidden="true"
		></div>
	{/key}
	<nav class="flex flex-col gap-5">
		{#each links as { href, label }, i (href)}
			<div class="overflow-hidden">
				<a
					{href}
					aria-current={isCurrent(href) ? 'page' : undefined}
					onclick={(event) => onLinkClick(event, href)}
					style:animation-delay="{250 + i * 80}ms"
					class={[
						'flex items-center justify-end gap-6 py-1 pr-2 font-display text-6xl leading-[1.15] font-bold tracking-tight text-fg-strong italic',
						$mobileMenuOpen && 'animate-menu-link'
					]}
				>
					<span
						style:animation-delay="{500 + i * 80}ms"
						class={[
							'size-3 shrink-0 rounded-xs bg-primary transition-[scale] duration-300 ease-out',
							deLocalizeHref(href) === indicatorPath ? 'scale-100' : 'scale-0',
							$mobileMenuOpen && deLocalizeHref(href) === openedPath && 'animate-menu-indicator'
						]}
						aria-hidden="true"
					></span>
					{label}
				</a>
			</div>
		{/each}
	</nav>
</div>
