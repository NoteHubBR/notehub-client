import { clsx } from 'clsx';
import { IconEyeClosed } from '@tabler/icons-react';

export const Toggler = () => (
    <button className={clsx(
        'p-1 rounded-full',
        'dark:text-midlight text-middark',
        'dark:hover:bg-light/5 hover:bg-dark/5',
        '',
    )}>
        <IconEyeClosed size={18} />
    </button>
)