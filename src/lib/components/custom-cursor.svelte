<script>
	import ArrowRight from '@lucide/svelte/icons/arrow-right'
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right'
	import Copy from '@lucide/svelte/icons/copy'
	import { afterNavigate } from '$app/navigation'
	import { m } from '$lib/paraglide/messages'
	import { COPIED_EVENT } from '$lib/copy-to-clipboard.js'
	import { finePointer } from '$lib/pointer.js'

	let x = $state(0)
	let y = $state(0)
	let renderX = $state(0)
	let renderY = $state(0)
	let visible = $state(false)
	let copied = $state(false)
	let variant = $state('default') // 'default' | 'hover' | 'link' | 'copy' | 'read'

	const content = $derived(copied ? 'copied' : variant)
	const labelled = $derived(['link', 'copy', 'read', 'copied'].includes(content))

	// base.css hides Safari's native cursor only while this is set
	$effect(() => {
		const html = document.documentElement
		html.classList.toggle('cursor-label', labelled)
		return () => html.classList.remove('cursor-label')
	})

	const INTERACTIVE_SELECTOR =
		'a[href], button, input, select, textarea, [role="button"], .cursor-hover'
	const LINK_SELECTOR = 'a[href]'

	const isExternalLink = (target) => {
		const link = target.closest(LINK_SELECTOR)
		return (
			link instanceof HTMLAnchorElement &&
			/^https?:$/.test(link.protocol) &&
			link.origin !== window.location.origin
		)
	}
	const READ_SELECTOR = '[data-cursor="read"]'
	const COPY_SELECTOR = '[data-cursor="copy"]'
	const COPIED_DURATION = 1500

	const getVariant = (target) => {
		if (!(target instanceof Element)) return 'default'
		if (target.closest(COPY_SELECTOR)) return 'copy'
		if (target.closest(READ_SELECTOR)) return 'read'
		if (isExternalLink(target)) return 'link'
		if (target.closest(INTERACTIVE_SELECTOR)) return 'hover'
		return 'default'
	}

	const updateVariant = (target) => {
		// keep the confirmation up until the timeout, wherever the pointer goes
		if (!copied) variant = getVariant(target)
	}

	// the page can change under a still pointer (scroll, navigation), so re-hit-test at its last position
	const refreshVariant = () => {
		if (visible) updateVariant(document.elementFromPoint(x, y))
	}

	afterNavigate(refreshVariant)

	$effect(() => {
		if (!finePointer.current) return

		let frame
		let copiedTimeout

		const tick = () => {
			renderX += (x - renderX) * 0.35
			renderY += (y - renderY) * 0.35
			frame = requestAnimationFrame(tick)
		}
		frame = requestAnimationFrame(tick)

		const handleMove = (e) => {
			x = e.clientX
			y = e.clientY
			if (!visible) {
				renderX = x
				renderY = y
				visible = true
			}
			updateVariant(e.target)
		}

		const handleCopied = () => {
			copied = true
			clearTimeout(copiedTimeout)
			copiedTimeout = setTimeout(() => {
				copied = false
				refreshVariant()
			}, COPIED_DURATION)
		}

		const handleLeave = () => {
			visible = false
		}

		// capture-phase pointermove: bits-ui's slider stops propagation of drag moves on document
		window.addEventListener('pointermove', handleMove, true)
		// capture: scroll doesn't bubble, this also catches nested scroll containers
		window.addEventListener('scroll', refreshVariant, { capture: true, passive: true })
		document.addEventListener('pointerleave', handleLeave)
		window.addEventListener(COPIED_EVENT, handleCopied)

		return () => {
			cancelAnimationFrame(frame)
			clearTimeout(copiedTimeout)
			window.removeEventListener(COPIED_EVENT, handleCopied)
			window.removeEventListener('pointermove', handleMove, true)
			window.removeEventListener('scroll', refreshVariant, true)
			document.removeEventListener('pointerleave', handleLeave)
			visible = false
		}
	})
</script>

{#if finePointer.current}
	{@const sizeClass =
		content === 'copied'
			? 'h-9 w-24'
			: content === 'hover'
				? 'size-8'
				: content === 'link' || content === 'copy'
					? 'size-10'
					: content === 'read'
						? 'h-9 w-22'
						: 'size-4'}
	{@const radiusClass = content === 'default' ? 'rounded-xs' : 'rounded-sm'}
	{@const bgClass = content === 'hover' ? 'bg-cursor/60' : 'bg-cursor'}
	{@const layer = (name) => [
		'absolute flex items-center justify-center whitespace-nowrap transition-[opacity,transform] duration-200 ease-out',
		content === name ? 'scale-100 opacity-100 delay-75' : 'scale-50 opacity-0'
	]}
	<div class="pointer-events-none fixed inset-0 z-9999 [view-transition-name:cursor]">
		<div
			class={[
				'absolute top-0 left-0 flex items-center justify-center overflow-hidden text-sm font-semibold tracking-widest text-cursor-fg transition-[width,height,border-radius,opacity,background-color] duration-200 ease-out',
				sizeClass,
				radiusClass,
				bgClass,
				!visible && 'opacity-0',
				!labelled && 'in-[.safari]:opacity-0'
			]}
			style:transform={`translate(${renderX}px, ${renderY}px) translate(-50%, -50%)`}
		>
			<span class={layer('link')}><ArrowUpRight class="size-5" strokeWidth={2.5} /></span>
			<span class={layer('copy')}><Copy class="size-5" strokeWidth={2.5} /></span>
			<span class={[layer('read'), 'gap-1']}
				>{m.cursor_read()}<ArrowRight class="size-4" strokeWidth={2.5} /></span
			>
			<span class={layer('copied')}>{m.cursor_copied()}</span>
		</div>
	</div>
{/if}
