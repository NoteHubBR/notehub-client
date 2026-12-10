import { clsx } from 'clsx';
import { IconChevronUp } from '@tabler/icons-react';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    expanded: boolean;
}

export const Button = ({ expanded, ...rest }: Props) => {

    const label = expanded ? 'Reduzir' : 'Expandir';

    return (
        <button
            {...rest}
            type='button'
            aria-label={label}
            className={clsx(
                'group relative',
                'p-1 rounded-full',
                'dark:bg-light/5 bg-dark/5',
                'dark:focus-visible:bg-light/10 focus-visible:bg-dark/10',
                'dark:hover:bg-light/10 hover:bg-dark/10',
                'dark:focus:bg-light/10 focus:bg-dark/10',
                'transition-colors duration-100 ease-in-out',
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
            <IconChevronUp
                aria-hidden='true'
                size={18}
                className={clsx(
                    'dark:text-semilight text-semidark',
                    'transition-all duration-[333ms] ease-in-out',
                    expanded
                        ? 'rotate-180'
                        : 'rotate-0',
                )}
            />
        </button>
    )

}