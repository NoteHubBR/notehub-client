import { clsx } from 'clsx';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    suggestion: string;
}

export const Suggestion = ({ suggestion, ...rest }: Props) => {

    return (
        <li
            className='self-end'
        >
            <button
                {...rest}
                type='button'
                className={clsx(
                    'px-2.5 py-2 rounded-3xl rounded-br-none',
                    'border dark:border-secondary border-primary',
                    'dark:bg-secondary/15 bg-primary/15',
                    'text-xs dark:text-lighter text-darker',
                    'dark:hover:bg-secondary/5 hover:bg-primary/5',
                    'dark:focus-visible:bg-secondary/5 focus-visible:bg-primary/5',
                    'transition-colors duration-100 ease-in-out',
                )}
            >
                {suggestion}
            </button>
        </li>
    )

}