import { bubble } from '../bubble';
import { clsx } from 'clsx';
import { Icon } from '@/components/icons';

export const Loading = (props: React.LiHTMLAttributes<HTMLLIElement>) => (
    <li
        {...props}
        aria-hidden='true'
        className={clsx(
            bubble('agent'),
            'px-2.5 py-2',
            'bg-gradient-to-br',
            'dark:from-secondary/75 dark:via-primary/75 dark:to-inverted/75',
            'from-secondary via-primary to-inverted',
        )}
    >
        <Icon.Dots className='!w-[3px] !h-[3px] !bg-white' />
    </li>
)