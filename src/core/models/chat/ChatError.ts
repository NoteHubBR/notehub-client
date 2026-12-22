import { Chat, History } from './Chat';

type ErrorReply = {
    content: string;
    error: History['error'];
    status: Chat['status'];
    restoreMessage?: boolean;
    clearNoteId?: boolean;
}

export const FALLBACK_REPLY: ErrorReply = {
    content: 'Algo deu errado.',
    error: 'offline',
    status: 'offline',
}

export const ERROR_REPLIES: Partial<Record<number, ErrorReply>> = {
    403: {
        content: 'Ei, não era pra tu conhecer esse id 👀',
        error: 'forbidden',
        status: 'online',
        clearNoteId: true,
    },
    404: {
        content: 'Ei, não te conheço 👀',
        error: 'forbidden',
        status: 'online',
        clearNoteId: true,
    },
    422: {
        content: 'Anexe uma nota para perguntar sobre.',
        error: 'forbidden',
        status: 'online',
        restoreMessage: true,
    },
    429: {
        content: 'Limite excedido, volte mais tarde.',
        error: 'busy',
        status: 'busy',
        restoreMessage: true,
    },
    503: {
        content: 'IA temporariamente indisponível.',
        error: 'busy',
        status: 'busy',
        restoreMessage: true,
    },
    500: {
        content: 'Morri.',
        error: 'offline',
        status: 'offline',
        restoreMessage: true,
    },
}