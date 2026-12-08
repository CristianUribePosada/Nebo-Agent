<script lang="ts">
	import 'katex/dist/katex.min.css';
	import '#lib/styles/variables.css';
	import '#lib/styles/global.css';
	import '#lib/styles/sidebar.css';
	import '#lib/styles/chat.css';
	import '#lib/styles/settings-modal.css';
	import '#lib/styles/about.css';

	import { browser } from '$app/environment';
	import favicon from '#lib/assets/favicon.svg';
	import SettingsPopover from '#lib/components/SettingsPopover.svelte';
	import Sidebar from '#lib/components/Sidebar.svelte';
	import { getTranslations } from '#lib/i18n';
	import { appStore } from '#lib/store.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	let isSidebarOpen = $state(false);
	let isDesktopCollapsed = $state(false);
	let isSettingsOpen = $state(false);
	let t = $derived(getTranslations(appStore.language));

	$effect(() => {
		if (browser) {
			document.documentElement.setAttribute('data-theme', appStore.theme);
			document.documentElement.setAttribute('lang', appStore.language);
		}
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Nebo Agent</title>
</svelte:head>

<div class="app-shell">
	<Sidebar
		isOpen={isSidebarOpen}
		isCollapsed={isDesktopCollapsed}
		onClose={() => (isSidebarOpen = false)}
		onToggleCollapse={() => (isDesktopCollapsed = !isDesktopCollapsed)}
		onOpenSettings={() => (isSettingsOpen = !isSettingsOpen)}
	/>

	<main class="main-content">
		{#if isDesktopCollapsed}
			<button
				type="button"
				class="desktop-sidebar-toggle"
				onclick={() => (isDesktopCollapsed = false)}
				aria-label={t.toggleSidebar}
				title={t.toggleSidebar}
			>
				<svg
					width="18"
					height="18"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<rect x="3" y="3" width="18" height="18" rx="2" />
					<path d="M9 3v18" />
				</svg>
			</button>
		{/if}

		<header class="mobile-header">
			<button
				type="button"
				class="mobile-menu-btn"
				onclick={() => (isSidebarOpen = true)}
				aria-label={t.openMenu}
			>
				<svg
					width="22"
					height="22"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<path d="M3 12h18M3 6h18M3 18h18" />
				</svg>
			</button>
			<span class="mobile-header-title">Nebo Agent</span>
		</header>

		{@render children()}
	</main>

	<SettingsPopover
		isOpen={isSettingsOpen}
		onClose={() => (isSettingsOpen = false)}
		onNavigateAbout={() => (isSidebarOpen = false)}
	/>
</div>
