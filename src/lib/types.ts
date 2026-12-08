export type Role = 'user' | 'model';
export type Language = 'es' | 'en';
export type Theme = 'light' | 'dark';

export interface Message {
	id: string;
	role: Role;
	text: string;
	fuentes?: string[];
	isError?: boolean;
}

export interface Chat {
	id: string;
	title: string;
	messages: Message[];
	createdAt: number;
}

export interface AskHistoryItem {
	role: Role;
	text: string;
}

export interface AskRequest {
	pregunta: string;
	historial: AskHistoryItem[];
}

export interface AskResponse {
	respuesta: string;
	fuentes: string[];
	pasos: unknown[];
}
