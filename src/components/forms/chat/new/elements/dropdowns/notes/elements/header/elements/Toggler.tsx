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
                className='group relative'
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
                        'block',
                        'p-1 rounded-full',
                        'dark:text-midlight text-middark',
                        'dark:bg-light/5 bg-dark/5',
                        'dark:group-hover:bg-light/10 group-hover:bg-dark/10',
                        'dark:group-focus-visible:bg-light/20 group-focus-visible:bg-dark/20',
                        'group-focus-visible:scale-90 group-hover:scale-90 group-active:scale-75',
                        'transition-all duration-100 ease-in-out',
                    )}
                >
                    {showHidden
                        ? <IconEye size={18} />
                        : <IconEyeClosed size={18} />
                    }
                </span>
            </button>
        )
    )

}