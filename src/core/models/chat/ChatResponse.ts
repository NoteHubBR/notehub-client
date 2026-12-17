export type Link = {
    type: 'HELP' | 'ROUTE' | 'NOTE';
    target: string;
}

export type ChatHealth = {
    status: 'online' | 'busy';
    retryAfterSeconds: number;
}

export type ChatResponse = {
    message: string;
    links: Link[];
}