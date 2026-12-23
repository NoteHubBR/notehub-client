'use client';

import { Chat, Context, History, LowDetailNote } from '@/core';
import { createContext, useCallback, useLayoutEffect, useRef, useState } from 'react';

type AssistantOptions = {
    links: History['links'];
    error?: History['error'];
}

type Props = {
    retryAt: Chat['retryAt'];
    status: Chat['status'];
    notes: Chat['notes'];
    noteId: Chat['noteId'];
    history: Chat['history'];
    context: Chat['context'];
    addRetryAt: (retryAt: Chat['retryAt']) => void;
    addStatus: (status: Chat['status']) => void;
    addFromNote: (note: LowDetailNote) => void;
    addFromSuggestion: (note: LowDetailNote) => void;
    addId: (id: LowDetailNote['id'] | null) => void;
    addUserMessage: (content: string) => void;
    addAssistantMessage: (content: string, options?: AssistantOptions) => void;
    updatePendingStatus: () => void;
    addContext: (question: string, answer: string) => void;
    clearNote: () => void;
}

export const UserChatContext = createContext<Props>({} as Props);

export const UserChatProvider = ({ children }: { children: React.ReactNode }) => {

    const [retryAt, setRetryAt] = useState<Chat['retryAt']>(null);
    const [status, setStatus,] = useState<Chat['status']>(null);
    const [notes, setNotes] = useState<Chat['notes']>(null);
    const [noteId, setNoteId] = useState<Chat['noteId']>(null);
    const [context, setContext] = useState<Chat['context']>([]);
    const [history, setHistory] = useState<Chat['history']>([{
        role: 'ASSISTANT',
        content: 'Salve, como posso te ajudar? Lembrando que suas mensagens e as notas anexadas são processadas pelo Google para gerar as respostas, então evite compartilhar dados sensíveis.',
        links: [{ type: 'HELP', target: 'gentia' }],
    }]);

    const noteIdRef = useRef<Chat['noteId']>(null);

    useLayoutEffect(() => {
        noteIdRef.current = noteId;
    }, [noteId])

    const addRetryAt = useCallback((value: Chat['retryAt']): void => setRetryAt(value), []);

    const addStatus = useCallback((status: Chat['status']): void => setStatus(status), [])

    const addFromNote = useCallback((note: LowDetailNote): void => {
        setNotes((prev) => {
            const selected = noteIdRef.current;
            if (!prev) return [note];
            if (prev.some(n => n.id === note.id)) return prev;
            if (selected) return [note, ...prev.filter(n => n.id === selected)];
            return [note];
        })
    }, [])

    const addFromSuggestion = (note: LowDetailNote): void => {
        setNoteId(note.id);
        setNotes((prev) => {
            if (!prev) return [note];
            if (prev.some(n => n.id === note.id)) return prev;
            return [...prev.slice(0, 1), note]
        })
    }

    const addId = (id: LowDetailNote['id'] | null): void => setNoteId(id);

    const pushHistory = (item: History) => setHistory(prev => [...prev, item]);

    const addUserMessage = (content: string) => {
        pushHistory({ role: 'USER', content, links: [], pending: true });
    }

    const addAssistantMessage = (content: string, { links = [], error }: AssistantOptions = { links: [] }) => {
        pushHistory({ role: 'ASSISTANT', content, links, pending: false, error });
    }

    const updatePendingStatus = () => {
        setHistory(prev => {
            const index = prev.findLastIndex(item => item.role === 'USER');
            if (index === -1) return prev;
            const updated = [...prev];
            updated[index] = { ...updated[index], pending: false };
            return updated;
        })
    }

    const addContext = (question: string, answer: string) => {
        const next: Context[] = [
            { role: 'USER', content: question },
            { role: 'ASSISTANT', content: answer.slice(0, 2000) },
        ]
        setContext(prev => [...prev.slice(-8), ...next]);
    }

    const clearNote = () => {
        setNotes((prev) => {
            const selected = noteIdRef.current;
            if (!prev) return null;
            if (selected) return [...prev.filter(n => n.id === selected)];
            return null;
        })
    }

    return (
        <UserChatContext.Provider value={{
            retryAt,
            status,
            notes,
            noteId,
            history,
            context,
            addRetryAt,
            addStatus,
            addFromNote,
            addFromSuggestion,
            addId,
            addUserMessage,
            addAssistantMessage,
            updatePendingStatus,
            addContext,
            clearNote,
        }}>
            {children}
        </UserChatContext.Provider>
    )

}