import { Chat, LowDetailNote } from '@/core';
import { clsx } from 'clsx';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    icon: React.ElementType;
    file: LowDetailNote;
    fileId: Chat['noteId'];
}

export const File = ({ icon: Icon, file, fileId, ...rest }: Props) => {

    const label = file.id === fileId ? 'Desanexar' : 'Anexar';

    return (
        <button
            {...rest}
            type='button'
            aria-label={label}
            className={clsx(
                'transform-gpu',
                'group relative',
                'min-w-0 max-w-fit p-1.5 rounded-xl',
                'border',
                'flex-1 flex items-center gap-1',
                'font-medium text-xs',
                'transition-all duration-[333ms] ease-in-out',
                file.id === fileId
                    ? [
                        'border-solid',
                        'dark:border-secondary border-primary',
                        'dark:text-secondary text-primary',
                        'dark:bg-dark bg-light',
                        'hover:border-dashed focus-visible:border-dashed',
                        'dark:hover:text-secondary/75 hover:text-primary/75',
                        'dark:hover:bg-transparent hover:bg-transparent',
                        'dark:focus-visible:text-secondary/75 focus-visible:text-primary/75',
                        'dark:focus-visible:bg-transparent focus-visible:bg-transparent',
                    ]
                    : [
                        'border-dashed',
                        'dark:border-light/20 border-dark/20',
                        'dark:text-semilight/75 text-semidark/75',
                        'dark:bg-transparent bg-transparent',
                        'hover:border-solid focus-visible:border-solid',
                        'dark:hover:border-light/20 hover:border-dark/20',
                        'dark:hover:bg-dark hover:bg-light',
                        'dark:hover:text-semilight/75 hover:text-semidark/75',
                        'dark:focus-visible:border-light/20 focus-visible:border-dark/20',
                        'dark:focus-visible:bg-dark focus-visible:bg-light',
                        'dark:focus-visible:text-semilight/75 focus-visible:text-semidark/75',

                    ],
            )}
        >
            <span
                aria-hidden='true'
                className={clsx(
                    'pointer-events-none select-none',
                    'absolute left-1/2 bottom-[125%] -translate-x-1/2',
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
            <span aria-hidden='true'>
                <Icon size={18} />
            </span>
            <span className='truncate'>
                {file.name}
            </span>
        </button>
    )

}