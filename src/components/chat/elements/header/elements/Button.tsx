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
                expanded
                    ? 'inmd:relative'
                    : 'inmd:absolute inset-0'
            )}
        >
            <span
                aria-hidden='true'
                className={clsx(
                    expanded ? 'inmd:block' : 'inmd:hidden',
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
                    expanded ? 'inmd:visible' : 'inmd:invisible',
                    'block p-1 rounded-full',
                    'dark:bg-light/5 bg-dark/5',
                    'dark:group-hover:bg-light/10 group-hover:bg-dark/10',
                    'dark:group-focus-visible:bg-light/20 group-focus-visible:bg-dark/20',
                    'group-focus-visible:scale-90 group-hover:scale-90 group-active:scale-75',
                    'transition-all duration-100 ease-in-out',
                )}
            >
                <IconChevronUp
                    size={18}
                    className={clsx(
                        'dark:text-semilight text-semidark',
                        'transition-all duration-[333ms] ease-in-out',
                        'inmd:transition-none inmd:duration-0',
                        expanded
                            ? 'rotate-180'
                            : 'rotate-0',
                    )}
                />
            </span>
        </button>
    )

}