import { Avatar, Button } from './elements';
import { clsx } from 'clsx';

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
        <Avatar />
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
            <p className='font-medium text-base dark:text-lighter/75 text-darker/75'>
                Gent IA
            </p>
        </div>
        <Button
            onClick={() => setExpanded(prev => !prev)}
            expanded={expanded}
        />
    </header>
)