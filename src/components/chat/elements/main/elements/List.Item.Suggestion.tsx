import { clsx } from 'clsx';
import { ENTER, TAIL } from '../bubble';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    suggestion: string;
}

export const Suggestion = ({ suggestion, ...rest }: Props) => {

    return (
        <li className={clsx('self-end origin-bottom-right', ENTER)}>
            <button
                {...rest}
                type='button'
                className={clsx(
                    TAIL.user,
                    'px-2.5 py-2 rounded-3xl',
                    'border dark:border-secondary border-primary',
                    'dark:bg-secondary/15 bg-primary/15',
                    'text-xs dark:text-lighter text-darker',
                    'dark:hover:bg-secondary/25 hover:bg-primary/25',
                    'dark:focus-visible:bg-secondary/25 focus-visible:bg-primary/25',
                    'disabled:opacity-50 disabled:pointer-events-none',
                    'transition-colors duration-100 ease-in-out',
                )}
            >
                {suggestion}
            </button>
        </li>
    )

}