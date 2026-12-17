import { clsx } from 'clsx';

export const Card = (props: React.HTMLAttributes<HTMLElement>) => (
    <section
        {...props}
        className={clsx(
            'select-none',
            'mt-6 px-6 py-6 rounded-xl',
            'flex flex-col gap-6',
            'dark:bg-gradient-to-r dark:from-darker dark:via-primary dark:to-secondary',
            'bg-gradient-to-r from-semidark via-primary to-secondary',
            'shine',
        )}
    />
)