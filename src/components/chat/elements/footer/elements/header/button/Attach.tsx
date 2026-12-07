import { IconPaperclip } from '@tabler/icons-react';
import { clsx } from 'clsx';

export const Attach = (props: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
    <button
        {...props}
        className={clsx(
            'group',
            'w-fit p-1.5 rounded-full',
            'flex items-center justify-center',
            'dark:bg-light/5 bg-dark/5',
            'dark:hover:bg-light/10 hover:bg-dark/10',
            'dark:focus:bg-light/15 focus:bg-dark/15',
            'transition-colors duration-100 ease-in-out',
            '',
        )}
    >
        <IconPaperclip
            size={18}
            className={clsx(
                'dark:text-semilight text-semidark',
                'group-active:scale-90',
                'transition-all ease-in-out',
                '',
            )}
        />
    </button>
)