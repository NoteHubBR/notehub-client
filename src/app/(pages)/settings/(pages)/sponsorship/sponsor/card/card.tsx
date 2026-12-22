import { clsx } from 'clsx'

export const Card = (props: React.HTMLAttributes<HTMLElement>) => <section
    className={clsx(
        'select-none',
        'mt-6 px-8 py-4 insm:p-4 rounded-xl',
        'inlg:col-span-2 inlg:row-start-2',
        'flex flex-col gap-3',
        'bg-transparent',
        'dark:bg-gradient-to-r dark:from-darker dark:via-dark dark:to-semidark',
        'bg-gradient-to-r from-semilight via-light to-lighter',
        'dark:drop-shadow-alpha-l-sm drop-shadow-alpha-d-sm'
    )}
    {...props}
/>