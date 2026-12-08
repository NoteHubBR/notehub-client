import { LowDetailNote } from '../note';

export type Message = {
    role: 'USER' | 'ASSISTANT';
    content: string;
}

export type Chat = {
    status: 'online' | 'busy' | 'offline' | null;
    notes: LowDetailNote[] | null;
    noteId: LowDetailNote['id'] | null;
    history: Message[];
}