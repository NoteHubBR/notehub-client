'use client';

import { Chat, LowDetailNote, Message } from '@/core';
import { createContext, useCallback, useRef, useState } from 'react';

type Props = {
    status: Chat['status'];
    notes: Chat['notes'];
    noteId: Chat['noteId'];
    history: Chat['history'];
    addStatus: (status: Chat['status']) => void;
    addFromNote: (note: LowDetailNote) => void;
    addFromSuggestion: (note: LowDetailNote) => void;
    addId: (id: LowDetailNote['id'] | null) => void;
    addHistory: (message: Message) => void;
}

export const UserChatContext = createContext<Props>({} as Props);

export const UserChatProvider = ({ children }: { children: React.ReactNode }) => {

    const [status, setStatus,] = useState<Chat['status']>(null);
    const [notes, setNotes] = useState<Chat['notes']>(null);
    const [noteId, setNoteId] = useState<Chat['noteId']>(null);
    const noteIdRef = useRef<Chat['noteId']>(null);
    noteIdRef.current = noteId;
    const [history, setHistory] = useState<Chat['history']>([{
        role: 'ASSISTANT',
        content: 'Salve, como posso te ajudar?',
    }]);

    const addStatus = (status: Chat['status']) => setStatus(status);

    const addFromNote = useCallback((note: LowDetailNote): void => {
        setNotes((prev) => {
            if (!prev) return [note];
            if (prev.some(n => n.id === note.id)) return prev;
            const selected = noteIdRef.current;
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

    const addHistory = (message: Message) => {
        setHistory(prev => {
            const next = [...prev, { ...message, content: message.content.slice(0, 2000) }];
            const trimmed = next.slice(-10);
            return trimmed[0]?.role === 'ASSISTANT' ? trimmed.slice(1) : trimmed;
        });
    }

    return (
        <UserChatContext.Provider value={{
            status,
            notes,
            noteId,
            history,
            addStatus,
            addFromNote,
            addFromSuggestion,
            addId,
            addHistory,
        }}>
            {children}
        </UserChatContext.Provider>
    )

}