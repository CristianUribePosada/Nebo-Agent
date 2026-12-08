<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { getTranslations } from '#lib/i18n';
	import { appStore } from '#lib/store.svelte';

	interface Props {
		isOpen: boolean;
		onClose: () => void;
		onNavigateAbout?: () => void;
	}

	let { isOpen, onClose, onNavigateAbout }: Props = $props();
	let t = $derived(getTranslations(appStore.language));

	function handleKeydown(event: KeyboardEvent) {
		if (isOpen && event.key === 'Escape') {
			onClose();
		}
	}

	function handleAboutClick() {
		onClose();
		onNavigateAbout?.();
		goto(resolve('/acerca-de'));
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#if isOpen}
	<div class="settings-popover-backdrop" onclick={onClose} aria-hidden="true"></div>

	<div class="settings-popover" role="dialog" aria-modal="true" aria-label={t.settings}>
		<div class="settings-section">
			<div class="settings-section-title">{t.settingsLanguageSection}</div>
			<div class="settings-toggle-group">
				<button
					type="button"
					class="settings-option-pill"
					class:is-selected={appStore.language === 'es'}
					onclick={() => appStore.setLanguage('es')}
				>
					{t.languageEs}
				</button>
				<button
					type="button"
					class="settings-option-pill"
					class:is-selected={appStore.language === 'en'}
					onclick={() => appStore.setLanguage('en')}
				>
					{t.languageEn}
				</button>
			</div>
		</div>

		<div class="settings-section">
			<div class="settings-section-title">{t.settingsThemeSection}</div>
			<div class="settings-toggle-group">
				<button
					type="button"
					class="settings-option-pill"
					class:is-selected={appStore.theme === 'light'}
					onclick={() => appStore.setTheme('light')}
				>
					{t.themeLight}
				</button>
				<button
					type="button"
					class="settings-option-pill"
					class:is-selected={appStore.theme === 'dark'}
					onclick={() => appStore.setTheme('dark')}
				>
					{t.themeDark}
				</button>
			</div>
		</div>

		<div class="settings-section">
			<div class="settings-section-title">{t.settingsInfoSection}</div>
			<button type="button" class="settings-link-btn" onclick={handleAboutClick}>
				<span class="settings-link-left">
					<svg
						width="16"
						height="16"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						<circle cx="12" cy="12" r="10" />
						<path d="M12 16v-4M12 8h.01" />
					</svg>
					<span>{t.about}</span>
				</span>
				<svg
					width="15"
					height="15"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<path d="M9 18l6-6-6-6" />
				</svg>
			</button>
		</div>
	</div>
{/if}
