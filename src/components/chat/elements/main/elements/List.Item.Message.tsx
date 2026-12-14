import { clsx } from 'clsx';
import { History } from '@/core';

type Tone = { bubble: string[]; text: string };

const LAYOUT: Record<History['role'], string> = {
    USER: 'self-end rounded-br-none',
    ASSISTANT: 'self-start rounded-bl-none',
}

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
    bubble: ['dark:bg-light/5 bg-dark/5'],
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
}

export const Message = ({ history, ...rest }: Props) => {
    const tone = getTone(history);
    return (
        <li
            {...rest}
            className={clsx(
                'w-fit first:mt-16 p-3 rounded-3xl',
                'transition-all duration-[333ms] ease-in-out',
                LAYOUT[history.role],
                tone.bubble,
            )}
        >
            <p className={clsx('text-sm', tone.text)}>
                {history.content}
            </p>
        </li>
    )
}