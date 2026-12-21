import { clsx } from 'clsx';

export const Option = (props: React.ButtonHTMLAttributes<HTMLButtonElement>) => (
    <button
        {...props}
        className={clsx(
            'flex-1',
            'py-2.5 rounded-md',
            'bg-gradient-to-b',
            'dark:from-semidark dark:via-dark dark:to-dark',
            'from-semilight via-light to-light',
            'hover:opacity-85',
            'focus-visible:opacity-50',
            'transition-all duration-100 ease-in-out',
        )}
    />
)