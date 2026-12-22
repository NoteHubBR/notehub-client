import { Chat } from '@/core';
import { clsx } from 'clsx';
import { useChatCountdown } from '@/data/hooks';

type Props = React.HTMLAttributes<HTMLSpanElement> & {
    status: Chat['status'];
    retryAt: Chat['retryAt'];
}

export const Countdown = ({ status, retryAt, ...rest }: Props) => {

    const remaining = useChatCountdown(retryAt);

    const text = status === 'offline'
        ? 'Gent IA offline, tentando reconectar...'
        : remaining === null
            ? 'Gent IA indisponível'
            : remaining > 0
                ? `Disponível em ${remaining}s`
                : 'Reconectando...';

    return (
        <span
            {...rest}
            role='timer'
            className={clsx(
                'text-xs',
                status === 'offline'
                    ? 'dark:text-red-500 text-red-600'
                    : 'dark:text-yellow-500 text-yellow-600',
                'transition-colors duration-[333ms] ease-in-out',
            )}
        >
            {text}
        </span>
    )

}