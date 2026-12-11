import { clsx } from 'clsx';
import { IconEye, IconEyeClosed } from '@tabler/icons-react';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    showHidden: boolean;
}

export const Toggler = ({ showHidden, ...rest }: Props) => {

    const label = showHidden ? 'Esconder ocultas' : 'Exibir ocultas';

    return (
        (
            <button
                {...rest}
                aria-label={label}
                type='button'
                className={clsx(
                    'group relative',
                    'p-1 rounded-full',
                    'dark:text-midlight text-middark',
                    'dark:hover:bg-light/5 hover:bg-dark/5',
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
                {showHidden
                    ? <IconEye aria-hidden='true' size={18} />
                    : <IconEyeClosed aria-hidden='true' size={18} />
                }
            </button>
        )
    )

}