import type { AskHistoryItem, AskRequest, AskResponse } from './types';

const API_BASE_URL = 'https://nebo-agent.onrender.com';
const REQUEST_TIMEOUT_MS = 240_000;

export class ApiTimeoutError extends Error {
	constructor(message = 'Request timed out') {
		super(message);
		this.name = 'ApiTimeoutError';
	}
}

export class ApiAbortedError extends Error {
	constructor(message = 'Request aborted by user') {
		super(message);
		this.name = 'ApiAbortedError';
	}
}

export async function askAgent(
	pregunta: string,
	historial: AskHistoryItem[],
	externalSignal?: AbortSignal
): Promise<AskResponse> {
	const controller = new AbortController();
	let timedOut = false;

	const onExternalAbort = () => controller.abort();
	if (externalSignal) {
		if (externalSignal.aborted) {
			throw new ApiAbortedError();
		}
		externalSignal.addEventListener('abort', onExternalAbort, { once: true });
	}

	const timeoutId = setTimeout(() => {
		timedOut = true;
		controller.abort();
	}, REQUEST_TIMEOUT_MS);

	const payload: AskRequest = {
		pregunta,
		historial
	};

	try {
		const response = await fetch(`${API_BASE_URL}/ask`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify(payload),
			signal: controller.signal
		});

		if (!response.ok) {
			throw new Error(`HTTP error ${response.status}: ${response.statusText}`);
		}

		const data = (await response.json()) as AskResponse;
		return {
			respuesta: data.respuesta ?? '',
			fuentes: Array.isArray(data.fuentes) ? data.fuentes : [],
			pasos: Array.isArray(data.pasos) ? data.pasos : []
		};
	} catch (error) {
		if (error instanceof DOMException && error.name === 'AbortError') {
			if (timedOut) {
				throw new ApiTimeoutError();
			}
			throw new ApiAbortedError();
		}
		throw error;
	} finally {
		clearTimeout(timeoutId);
		externalSignal?.removeEventListener('abort', onExternalAbort);
	}
}
