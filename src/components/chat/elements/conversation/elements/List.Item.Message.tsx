import { bubble } from '../bubble';
import { clsx } from 'clsx';
import { History } from '@/core';

type Tone = { bubble: string[]; text: string };

const GRADIENT_TONE: Tone = {
    bubble: [
        'selection:!bg-lighter selection:!text-primary',
        'bg-gradient-to-br',
        'dark:from-secondary/75 dark:via-primary/75 dark:to-inverted/75',
        'from-secondary via-primary to-inverted',
    ],
    text: 'text-lighter',
}

const USER_TONE: Tone = {
    bubble: [
        'dark:bg-light/5 bg-dark/5',
        'ring-1 ring-inset dark:ring-light/10 ring-dark/10',
    ],
    text: 'dark:text-light text-dark',
}

const ASSISTANT_TONES: Record<'default' | NonNullable<History['error']>, Tone> = {
    default: GRADIENT_TONE,
    forbidden: GRADIENT_TONE,
    busy: {
        bubble: [
            'pointer-events-none select-none',
            'border dark:border-yellow-500 border-yellow-600',
            'dark:bg-yellow-500/15 bg-yellow-600/15',
        ],
        text: 'dark:text-yellow-500 text-yellow-600',
    },
    offline: {
        bubble: [
            'pointer-events-none select-none',
            'border dark:border-red-500 border-red-600',
            'dark:bg-red-500/15 bg-red-600/15',
        ],
        text: 'dark:text-red-500 text-red-600',
    },
}

const getTone = ({ role, error }: History): Tone => role === 'USER' ? USER_TONE : ASSISTANT_TONES[error ?? 'default'];

type Props = React.LiHTMLAttributes<HTMLLIElement> & {
    history: History;
    tail?: boolean;
}

export const Message = ({ history, tail = true, ...rest }: Props) => {
    const tone = getTone(history);
    return (
        <li
            {...rest}
            className={clsx(
                bubble(history.role === 'USER' ? 'user' : 'agent', tail),
                'first:mt-16 p-3',
                'break-words whitespace-pre-wrap',
                'transition-[color,background-color,border-color,border-radius] duration-[333ms] ease-in-out',
                tone.bubble,
            )}
        >
            <p className={clsx('text-sm', tone.text)}>
                {history.content}
            </p>
        </li>
    )
}