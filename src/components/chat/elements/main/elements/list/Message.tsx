import { clsx } from 'clsx';

type Props = React.LiHTMLAttributes<HTMLLIElement> & {
    isResponse?: boolean;
    msg: string;
}

export const Message = ({ isResponse, msg, ...rest }: Props) => (
    <li
        {...rest}
        className={clsx(
            'pointer-events-none select-none',
            'w-fit first:mt-16 p-3 rounded-3xl',
            isResponse
                ? [
                    'rounded-bl-none',
                    'self-start',
                    'bg-gradient-to-br',
                    'dark:from-secondary/75 dark:via-primary/75 dark:to-inverted/75',
                    'from-secondary via-primary to-inverted',
                ]
                : [
                    'rounded-br-none',
                    'self-end',
                    'dark:bg-light/5 bg-dark/5',
                ],
            'transition-all duration-[333ms] ease-in-out',
            '',
        )}
    >
        <p className={clsx(
            'text-sm',
            isResponse
                ? 'dark:text-lighter text-lighter'
                : 'dark:text-light text-dark',
            '',
        )}>
            {msg}
        </p>
    </li>
)