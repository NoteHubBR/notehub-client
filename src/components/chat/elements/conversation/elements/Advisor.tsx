import { clsx } from 'clsx';

export const Advisor = (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
        {...props}
        className={clsx(
            'z-10 absolute left-1/2 -translate-x-1/2 top-2.5',
            'w-4/5 mx-auto px-4 py-2 rounded-full',
            'text-center text-xs dark:text-light/75 text-dark/75',
            'dark:bg-dark bg-light',
            'transition-colors duration-[333ms] ease-in-out',
        )}
    />
)