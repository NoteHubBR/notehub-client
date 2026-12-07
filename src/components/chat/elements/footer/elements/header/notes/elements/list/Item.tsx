import { clsx } from 'clsx';
import { IconFileTextUp } from '@tabler/icons-react';
import { LowDetailNote } from '@/core'

type Props = React.LiHTMLAttributes<HTMLLIElement> & {
    note: string;
}

export const Item = ({ note, ...rest }: Props) => (
    <li {...rest}>
        <button className={clsx(
            'w-full p-1 rounded-xl',
            'flex items-center gap-3',
            'font-medium text-start text-sm',
            'dark:text-light/50 text-dark/50',
            'dark:hover:bg-light/10 hover:bg-dark/10',
            '',
        )}>
            <span className={clsx(
                'transition-colors duration-[333ms] ease-in-out',
                '',
            )}>
                <IconFileTextUp size={18} />
            </span>
            <span className={clsx(
                'truncate',
                'flex-1',
                'transition-colors duration-[333ms] ease-in-out',
                '',
            )}>
                {note}
            </span>
        </button>
    </li>
)