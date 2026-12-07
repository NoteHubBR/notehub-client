import { clsx } from 'clsx';
import { IconChevronUp } from '@tabler/icons-react';

type Props = React.HTMLAttributes<HTMLElement> & {
    expanded: boolean;
    setExpanded: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Header = ({ expanded, setExpanded, ...rest }: Props) => (
    <header
        {...rest}
        className={clsx(
            'px-4 py-4',
            'flex items-center justify-between gap-4',
            'dark:bg-darker bg-lighter',
            'transition-colors duration-[333ms] ease-in-out',
            '',
        )}
    >
        <div
            className={clsx(
                'relative',
                'w-[40px] h-[40px] rounded-full',
                'bg-gradient-to-tr from-primary to-inverted',
                '',
            )}
        >
            <div
                className={clsx(
                    'absolute right-0 bottom-0',
                    'w-3 h-3 rounded-full',
                    'flex items-center justify-center',
                    'bg-indigo-600/50',
                    '',
                )}
            >
                <div
                    className='w-2 h-2 rounded-full bg-indigo-600'
                />
            </div>
        </div>
        <div className='flex-1 flex flex-col transition-colors duration-[333ms] ease-in-out'>
            <p className={clsx(
                'font-medium text-xs',
                'dark:text-light/50 text-dark/50',
                'transition-all duration-[666ms] ease-in-out origin-left',
                expanded
                    ? 'h-auto scale-100'
                    : 'transition-none h-0 scale-0',
                '',
            )}>
                Fale com a
            </p>
            <p className='font-medium text-base dark:text-lighter/75 text-darker/75'>Gent IA</p>
        </div>
        <button
            onClick={() => setExpanded(prev => !prev)}
            className={clsx(
                'p-1 rounded-full',
                'dark:bg-light/5 bg-dark/5',
                'dark:hover:bg-light/10 hover:bg-dark/10',
                '',
            )}
        >
            <IconChevronUp
                size={18}
                className={clsx(
                    'dark:text-semilight text-semidark',
                    'transition-all duration-[333ms] ease-in-out',
                    expanded
                        ? 'rotate-180'
                        : 'rotate-0',
                )}
            />
        </button>
    </header>
)