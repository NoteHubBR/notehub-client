import { Chat, LowDetailNote } from '@/core';
import { clsx } from 'clsx';
import { CompositeItem } from '@ariakit/react';
import { IconFileTextUp } from '@tabler/icons-react';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    fileId: Chat['noteId'];
    note: LowDetailNote;
}

export const Item = ({ fileId, note, ...rest }: Props) => (
    <li>
        <CompositeItem
            {...rest}
            tabbable
            className={clsx(
                'w-full p-1 rounded-xl',
                'flex items-center gap-3',
                'font-medium text-start text-sm',
                note.id === fileId
                    ? [
                        'dark:text-light text-light',
                        'dark:bg-secondary/75 bg-primary/75',
                    ]
                    : [
                        'dark:text-light/50 text-dark/50',
                        'dark:hover:bg-light/10 hover:bg-dark/10',
                        'dark:focus-within:bg-light/20 focus-within:bg-dark/20',
                    ],
            )}
        >
            <span className={clsx(
                'transition-colors duration-[333ms] ease-in-out',
            )}>
                <IconFileTextUp size={18} />
            </span>
            <span className={clsx(
                'truncate',
                'flex-1',
                'transition-colors duration-[333ms] ease-in-out',
            )}>
                {note.name}
            </span>
        </CompositeItem>
    </li>
)