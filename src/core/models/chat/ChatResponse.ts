export type Link = {
    type: 'HELP' | 'ROUTE' | 'NOTE';
    target: string;
}

export type ChatResponse = {
    message: string;
    links: Link[];
}