import { clsx } from 'clsx';

export const Card = (props: React.HTMLAttributes<HTMLElement>) => (
    <section
        {...props}
        className={clsx(
            'select-none',
            'px-6 py-3 rounded-xl',
            'inlg:col-span-2 inlg:row-start-2',
            'flex flex-col gap-3',
            'dark:bg-gradient-to-r dark:from-darker dark:via-primary dark:to-secondary',
            'bg-gradient-to-r from-semidark via-primary to-secondary',
            'shine',
        )}
    />
)