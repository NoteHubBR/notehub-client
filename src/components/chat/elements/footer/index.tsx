import { clsx } from 'clsx';
import { Header } from './elements';
import { IconArrowUp } from '@tabler/icons-react';

type Props = React.HTMLAttributes<HTMLSpanElement> & {
    expanded: boolean;
}

export const Footer = ({ expanded, ...rest }: Props) => (
    <footer
        {...rest}
        className={clsx(
            'p-4',
            'flex flex-col gap-2',
            '',
        )}
    >
        <Header expanded={expanded} />
        <textarea
            className={clsx(
                'resize-none outline-none',
                'px-1.5 py-2',
                'border-b dark:border-light/10 border-dark/20',
                'font-medium text-sm',
                'dark:text-semilight text-semidark',
                'dark:placeholder:text-semilight/50 placeholder:text-semidark/50',
                'bg-transparent',
                '',
            )}
            rows={1}
            cols={1}
            placeholder='Digite sua mensagem...'
        />
        <button
            className={clsx(
                'group',
                'w-fit p-1.5 rounded-full',
                'self-end flex items-center justify-center',
                'dark:bg-light/5 bg-dark/5',
                'dark:hover:bg-light/10 hover:bg-dark/10',
                'dark:focus:bg-light/15 focus:bg-dark/15',
                'transition-colors duration-100 ease-in-out',
                '',
            )}
        >
            <IconArrowUp
                size={18}
                className={clsx(
                    'dark:text-semilight text-semidark',
                    'group-active:scale-90',
                    'transition-all ease-in-out',
                    '',
                )}
            />
        </button>
    </footer>
)