<script lang="ts">
	import { getTranslations } from '#lib/i18n';
	import { appStore } from '#lib/store.svelte';

	interface Props {
		disabled?: boolean;
		isBusy?: boolean;
		onSubmit: (text: string) => void;
		onStop?: () => void;
	}

	let { disabled = false, isBusy = false, onSubmit, onStop }: Props = $props();
	let value = $state('');
	let textareaEl: HTMLTextAreaElement | undefined = $state();
	let t = $derived(getTranslations(appStore.language));

	function adjustHeight() {
		if (!textareaEl) return;
		textareaEl.style.height = 'auto';
		textareaEl.style.height = `${Math.min(textareaEl.scrollHeight, 180)}px`;
	}

	function handleSubmit() {
		const trimmed = value.trim();
		if (!trimmed || disabled) return;
		onSubmit(trimmed);
		value = '';
		if (textareaEl) {
			textareaEl.style.height = 'auto';
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Enter' && !event.shiftKey) {
			event.preventDefault();
			handleSubmit();
		}
	}
</script>

<div class="input-area-wrapper">
	<form
		class="input-box"
		onsubmit={(e) => {
			e.preventDefault();
			handleSubmit();
		}}
	>
		<textarea
			bind:this={textareaEl}
			bind:value
			rows="1"
			class="input-textarea"
			placeholder={t.inputPlaceholder}
			{disabled}
			oninput={adjustHeight}
			onkeydown={handleKeydown}
			aria-label={t.inputPlaceholder}></textarea>

		{#if isBusy}
			<button
				type="button"
				class="input-stop-btn"
				onclick={() => onStop?.()}
				aria-label={t.stop}
				title={t.stop}
			>
				<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
					<rect x="6" y="6" width="12" height="12" rx="2" />
				</svg>
			</button>
		{:else}
			<button
				type="submit"
				class="input-send-btn"
				disabled={disabled || value.trim().length === 0}
				aria-label={t.send}
				title={t.send}
			>
				<svg
					width="18"
					height="18"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.2"
				>
					<path d="M5 12h14M12 5l7 7-7 7" />
				</svg>
			</button>
		{/if}
	</form>
</div>
