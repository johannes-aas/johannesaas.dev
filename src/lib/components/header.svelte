<script>
	import { onMount } from 'svelte'
	import MobileMenu from './mobile-menu.svelte'
	import Logo from './logo.svelte'
	import ThemeSwitcher from './theme-switcher.svelte'
	import LanguageSwitcher from './language-switcher.svelte'
	import { page } from '$app/state'
	import { m } from '$lib/paraglide/messages'
	import { deLocalizeHref, localizeHref } from '$lib/paraglide/runtime'
	import Button from '$lib/components/button.svelte'
	import { mobileMenuOpen } from '$lib/stores/panelState'

	const links = [
		{ href: localizeHref('/'), label: m.nav_home() },
		{ href: localizeHref('/projects'), label: m.nav_projects() },
		{ href: localizeHref('/about'), label: m.nav_about() }
		// { href: localizeHref('/blog'), label: m.nav_blog() }
	]

	const currentPath = $derived(deLocalizeHref(page.url.pathname))

	let nav = $state()
	let linkEls = $state([])
	let indicatorX = $state(0)
	let indicatorVisible = $state(false)
	let slide = $state(false)
	let ready = $state(false)

	function measure() {
		const el = linkEls[links.findIndex((l) => deLocalizeHref(l.href) === currentPath)]
		if (!el || !nav) {
			indicatorVisible = false
			return
		}
		slide = indicatorVisible
		indicatorX = el.offsetLeft + el.offsetWidth / 2 - 8
		indicatorVisible = true
	}

	$effect(() => {
		currentPath
		measure()
	})

	onMount(() => {
		const observer = new ResizeObserver(measure)
		observer.observe(nav)
		let frame
		document.fonts.ready.then(() => {
			measure()
			frame = requestAnimationFrame(() => (ready = true))
		})
		return () => {
			observer.disconnect()
			cancelAnimationFrame(frame)
		}
	})

	function toggleMenu() {
		$mobileMenuOpen = !$mobileMenuOpen
	}
</script>

<svelte:window onresize={measure} />

<header class="relative z-30 flex items-center backdrop-blur-md">
	<a
		href={currentPath === '/' ? undefined : localizeHref('/')}
		aria-current={currentPath === '/' ? 'page' : undefined}
		class="box-border size-16 flex-none p-3.5 sm:size-18 sm:p-4"
	>
		<Logo />
	</a>
	<nav
		bind:this={nav}
		class="relative hidden flex-1 items-center justify-center gap-4 text-sm sm:flex"
	>
		{#each links as { href, label }, i (href)}
			{@const current = deLocalizeHref(href) === currentPath}
			<a
				bind:this={linkEls[i]}
				href={current ? undefined : href}
				aria-current={current ? 'page' : undefined}
				aria-disabled={current || undefined}
				class={[
					'px-3 py-2',
					current ? 'text-fg-strong' : 'text-fg hover:text-fg-strong hover:transition-colors'
				]}
			>
				{label}
			</a>
		{/each}
		<span
			aria-hidden="true"
			style:transform={`translateX(${indicatorX}px)`}
			class={[
				'pointer-events-none absolute -bottom-0.5 left-0 h-[3px] w-4 bg-primary',
				indicatorVisible ? 'opacity-100' : 'opacity-0',
				ready && [
					slide ? 'transition-[transform,opacity]' : 'transition-opacity',
					'duration-300 ease-in-out'
				]
			]}
		></span>
	</nav>
	<div class="ml-auto flex items-center self-stretch">
		<LanguageSwitcher />
		<ThemeSwitcher />
		<Button
			variant="header"
			class={['w-24 sm:hidden', $mobileMenuOpen && 'bg-panel text-fg-strong']}
			onclick={toggleMenu}
			aria-label={$mobileMenuOpen ? m.nav_close_menu() : m.nav_open_menu()}
			aria-expanded={$mobileMenuOpen}
			aria-controls="mobile-menu"
		>
			<span class="relative block h-6 w-9" aria-hidden="true">
				<span
					class={[
						'absolute top-1/2 left-0 h-px w-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]',
						$mobileMenuOpen ? 'translate-y-0 rotate-45 scale-x-67' : '-translate-y-1'
					]}
				></span>
				<span
					class={[
						'absolute top-1/2 left-0 h-px w-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]',
						$mobileMenuOpen ? 'translate-y-0 -rotate-45 scale-x-67' : 'translate-y-1'
					]}
				></span>
			</span>
		</Button>
	</div>
</header>

<MobileMenu {links} />
