import { clsx } from 'clsx';

type Props = React.InputHTMLAttributes<HTMLInputElement>;

export const Filter = (props: Props) => (
    <input
        {...props}
        type="text"
        placeholder='Filtrar por...'
        className={clsx(
            'w-full py-1 px-2 rounded-md',
            'border-2 dark:border-light/10 border-dark/10',
            'text-sm',
            'dark:text-light/75 text-dark/75',
            'dark:placeholder:text-light/25 placeholder:text-dark/25',
            'dark:bg-dark bg-light',
            'transition-colors duration-[333ms] ease-in-out',
            'dark:focus:border-secondary focus:border-primary',
            '',
        )}
    />
)