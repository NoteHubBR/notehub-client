export type Link = {
    type: 'HELP' | 'NOTE';
    target: string;
}

export type ChatResponse = {
    message: string;
    links: Link[];
}