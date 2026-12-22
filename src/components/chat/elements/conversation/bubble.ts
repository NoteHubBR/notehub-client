import { clsx } from 'clsx';

export type Side = 'user' | 'agent';

export const TAIL: Record<Side, string> = {
    user: 'rounded-br-md',
    agent: 'rounded-bl-md',
}

export const ENTER = 'motion-safe:animate-bubble-in';

const SIDE: Record<Side, string> = {
    user: 'self-end origin-bottom-right',
    agent: 'self-start origin-bottom-left',
}

export const bubble = (side: Side, tail = true) =>
    clsx('w-fit max-w-[85%] rounded-3xl', SIDE[side], tail && TAIL[side], ENTER);