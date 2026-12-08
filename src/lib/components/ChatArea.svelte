<script lang="ts">
	import { tick } from 'svelte';
	import { ApiAbortedError, ApiTimeoutError, askAgent } from '#lib/api';
	import { getTranslations } from '#lib/i18n';
	import { appStore } from '#lib/store.svelte';
	import type { AskHistoryItem } from '#lib/types';
	import InputBox from './InputBox.svelte';
	import MessageItem from './MessageItem.svelte';

	let scrollContainer: HTMLDivElement | undefined = $state();
	let t = $derived(getTranslations(appStore.language));
	let messages = $derived(appStore.activeChat?.messages ?? []);
	let isBusy = $derived(appStore.isLoading || appStore.isTyping);

	let activeAbortController: AbortController | null = null;
	let typingTimerId: ReturnType<typeof setInterval> | null = null;

	async function scrollToBottom(smooth = false) {
		await tick();
		if (scrollContainer) {
			scrollContainer.scrollTo({
				top: scrollContainer.scrollHeight,
				behavior: smooth ? 'smooth' : 'auto'
			});
		}
	}

	function stopTypingAnimation() {
		if (typingTimerId !== null) {
			clearInterval(typingTimerId);
			typingTimerId = null;
		}
		appStore.isTyping = false;
	}

	function handleStop() {
		if (activeAbortController) {
			activeAbortController.abort();
			activeAbortController = null;
		}
		stopTypingAnimation();
		appStore.isLoading = false;
	}

	function startTypewriter(chatId: string, messageId: string, fullText: string) {
		stopTypingAnimation();
		if (!fullText) return;

		appStore.isTyping = true;
		let index = 0;
		const total = fullText.length;
		const stepSize = Math.max(2, Math.ceil(total / 140));

		typingTimerId = setInterval(() => {
			index = Math.min(index + stepSize, total);
			appStore.updateMessageText(chatId, messageId, fullText.slice(0, index));
			void scrollToBottom(false);

			if (index >= total) {
				stopTypingAnimation();
			}
		}, 16);
	}

	async function handleSend(pregunta: string) {
		if (isBusy) return;

		const chat = appStore.ensureActiveChat();
		const historial: AskHistoryItem[] = chat.messages
			.filter((m) => !m.isError)
			.map((m) => ({
				role: m.role,
				text: m.text
			}));

		appStore.addMessage(chat.id, {
			role: 'user',
			text: pregunta
		});

		const controller = new AbortController();
		activeAbortController = controller;
		appStore.isLoading = true;
		await scrollToBottom(true);

		try {
			const response = await askAgent(pregunta, historial, controller.signal);
			appStore.isLoading = false;
			activeAbortController = null;

			const added = appStore.addMessage(chat.id, {
				role: 'model',
				text: '',
				fuentes: response.fuentes
			});

			startTypewriter(chat.id, added.id, response.respuesta);
		} catch (error) {
			appStore.isLoading = false;
			activeAbortController = null;

			if (error instanceof ApiAbortedError) {
				return;
			}

			const errorText = error instanceof ApiTimeoutError ? t.errorTimeout : t.errorGeneric;
			appStore.addMessage(chat.id, {
				role: 'model',
				text: errorText,
				isError: true
			});
			await scrollToBottom(true);
		}
	}
</script>

<section class="chat-container" aria-label="Chat">
	<div class="chat-messages-scroll" bind:this={scrollContainer}>
		<div class="chat-messages-inner">
			{#if messages.length === 0 && !appStore.isLoading}
				<div class="chat-empty-state">
					<h1 class="chat-welcome-title">{t.welcomeTitle}</h1>
					<p class="chat-welcome-subtitle">{t.welcomeSubtitle}</p>
				</div>
			{:else}
				{#each messages as message (message.id)}
					<MessageItem {message} />
				{/each}

				{#if appStore.isLoading}
					<div class="loading-indicator" role="status" aria-live="polite">
						<span class="loading-spinner" aria-hidden="true"></span>
						<span>{t.wakingAgent}</span>
					</div>
				{/if}
			{/if}
		</div>
	</div>

	<InputBox disabled={isBusy} {isBusy} onSubmit={handleSend} onStop={handleStop} />
</section>
