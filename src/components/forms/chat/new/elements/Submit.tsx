import { clsx } from 'clsx';
import { IconArrowUp } from '@tabler/icons-react';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    label?: string;
}

export const Submit = ({ label = 'Enviar', disabled, ...rest }: Props) => (
    <button
        {...rest}
        type='submit'
        disabled={disabled}
        aria-label={label}
        className={clsx(
            'group relative',
            disabled
                ? 'pointer-events-none animate-pulse'
                : 'pointer-events-auto animate-none'
        )}
    >
        <span
            aria-hidden='true'
            className={clsx(
                'pointer-events-none select-none',
                'absolute right-[125%] top-1/2 -translate-y-1/2',
                'whitespace-nowrap',
                'px-2 py-1 rounded-xl',
                'text-xs',
                'dark:text-midlight text-middark',
                'dark:bg-middark bg-midlight',
                'transition-opacity duration-[333ms] ease-in-out opacity-0',
                'group-hover:opacity-100',
                'group-focus-visible:opacity-100',
            )}
        >
            {label}
        </span>
        <span
            aria-hidden='true'
            className={clsx(
                'w-fit p-1.5 rounded-full',
                'flex items-center justify-center',
                'dark:bg-light/5 bg-dark/5',
                'dark:group-hover:bg-light/10 group-hover:bg-dark/10',
                'dark:group-focus-visible:bg-light/20 group-focus-visible:bg-dark/20',
                'group-focus-visible:scale-90 group-hover:scale-90 group-active:scale-75',
                'transition-all duration-100 ease-in-out',
            )}
        >
            <IconArrowUp
                size={18}
                className={clsx(
                    'dark:text-semilight text-semidark',
                    'transition-colors duration-[333ms] ease-in-out',
                )}
            />
        </span>
    </button>
)