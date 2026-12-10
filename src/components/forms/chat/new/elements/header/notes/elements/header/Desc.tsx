import { clsx } from 'clsx';

export const Desc = () => (
    <p className={clsx(
        'font-medium text-sm',
        'dark:text-lighter/75 text-darker/75',
        'transition-colors duration-[333ms] ease-in-out',
    )} >
        Suas notas
    </p>
)