import { Link } from './ChatResponse';
import { LowDetailNote } from '../note';

export type Context = {
    role: 'USER' | 'ASSISTANT';
    content: string;
}

export type History = Context & {
    links: Link[];
    pending?: boolean;
    error?: 'forbidden' | 'busy' | 'offline';
}

export type Chat = {
    status: 'online' | 'busy' | 'offline' | null;
    retryAt: number | null;
    notes: LowDetailNote[] | null;
    noteId: LowDetailNote['id'] | null;
    history: History[];
    context: Context[];
}