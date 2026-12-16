import { ApiError } from '@/api';
import { ChatService } from '@/services/chat';
import { ERROR_REPLIES, FALLBACK_REPLY, FieldError } from '@/core';
import { useChat } from '@/data/hooks';

type Dependencies = {
    token: string;
    create: ChatService['createMessage'];
    chat: ReturnType<typeof useChat>;
}

type Callbacks = {
    onFieldErrors?: (errors: FieldError[]) => void;
    onRestore?: () => void;
}

export const isSendBlocked = ({ status, history }: Dependencies['chat']): boolean => {
    return status === 'busy' || status === 'offline' || history.some(h => h.pending);
}

export const send = async (deps: Dependencies, msg: string, calls: Callbacks = {}): Promise<void> => {

    const { token, create, chat } = deps
    const { onFieldErrors, onRestore } = calls;

    if (isSendBlocked(chat)) return;
    chat.addUserMessage(msg);
    try {
        const { message, links } = await create(token, {
            message: msg,
            noteId: chat.noteId,
            history: chat.context,
        })
        chat.addStatus('online');
        chat.addContext(msg, message);
        chat.addAssistantMessage(message, { links });
    } catch (error) {
        const { response, data } = error as ApiError;
        if (response.status === 400 && Array.isArray(data) && onFieldErrors) return onFieldErrors(data);
        const reply = ERROR_REPLIES[response?.status] ?? FALLBACK_REPLY;
        if (reply.status) chat.addStatus(reply.status);
        if (reply.clearNoteId) chat.addId(null);
        if (reply.restoreMessage && onRestore) onRestore();
        chat.addAssistantMessage(reply.content, { links: [], error: reply.error });
    } finally {
        chat.updatePendingStatus();
    }

}