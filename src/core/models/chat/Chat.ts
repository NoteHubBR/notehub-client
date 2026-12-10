import { Link } from './ChatResponse';
import { LowDetailNote } from '../note';

export type Context = {
    role: 'USER' | 'ASSISTANT';
    content: string;
}

export type History = Context & {
    links: Link[];
    pending: boolean;
}

export type Chat = {
    status: 'online' | 'busy' | 'offline' | null;
    notes: LowDetailNote[] | null;
    noteId: LowDetailNote['id'] | null;
    history: History[];
    context: Context[];
}